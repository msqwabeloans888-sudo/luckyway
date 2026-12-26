-- Run after local-stubs.sql and the migration. Any failure stops the script.
\set ON_ERROR_STOP on
create function public.fails(q text) returns boolean language plpgsql as $$
begin execute q; return false; exception when others then return true; end $$;
create function public.rows_changed(q text) returns int language plpgsql as $$
declare n int; begin execute q; get diagnostics n = row_count; return n; end $$;
create function public.ok(c boolean, label text) returns text language plpgsql as $$
begin if c is not true then raise exception 'FAIL: %', label; end if; return 'ok: ' || label; end $$;

insert into auth.users (id, email, email_confirmed_at) values
 ('00000000-0000-0000-0000-00000000000a','a@x.test',now()),
 ('00000000-0000-0000-0000-00000000000b','b@x.test',now()),
 ('00000000-0000-0000-0000-00000000000c','c@x.test',now()),
 ('00000000-0000-0000-0000-00000000000d','d@x.test',null);
set role authenticated;

set test.uid = '00000000-0000-0000-0000-00000000000a';
select create_workspace('Alpha Mining','mining_contractor','South Africa') as org_a \gset
select ok(create_workspace('alpha mining ','mining_contractor','South Africa') = :'org_a', 'retry makes no duplicate');
insert into documents (organization_id, uploaded_by, document_name, document_type, storage_path)
 values (:'org_a', auth.uid(), 'Reg', 'registration', :'org_a' || '/reg.pdf');
insert into storage.objects values ('certifications', :'org_a' || '/c.pdf');
select create_invitation(:'org_a', 'c@x.test', 'member') as tok \gset
select create_invitation(:'org_a', 'b@x.test', 'viewer') as old_tok \gset
reset role;
update organization_invitations set expires_at = now() - interval '1 minute' where email = 'b@x.test';
set role authenticated;

set test.uid = '00000000-0000-0000-0000-00000000000b';
select create_workspace('Beta Build','construction_contractor','South Africa') as org_b \gset
select ok((select count(*) from profiles) = 1, 'B reads only own profile');
select ok((select count(*) from organizations) = 1, 'B sees only own organisation');
select ok((select count(*) from documents) = 0, 'B cannot read A documents');
select ok((select count(*) from storage.objects) = 0, 'B cannot read A files');
select ok((select count(*) from audit_logs where organization_id = :'org_a') = 0, 'B cannot read A audit log');
select ok(rows_changed(format('update organizations set name=%L where id=%L','Hacked',:'org_a')) = 0, 'B cannot edit A by id');
select ok(fails(format('insert into storage.objects values (%L,%L)','certifications',:'org_a' || '/x.pdf')), 'B cannot upload into A');
select ok(fails(format('select accept_invitation(%L)', :'old_tok')), 'expired invitation rejected');
select ok(fails(format('select accept_invitation(%L)', :'tok')), 'invitation is bound to its email');

set test.uid = '00000000-0000-0000-0000-00000000000c';
select ok(accept_invitation(:'tok') = :'org_a', 'invitation accepted');
select ok(fails(format('select accept_invitation(%L)', :'tok')), 'invitation cannot be reused');
select ok(fails('update organization_members set role = ''admin'''), 'member cannot write roles');
select ok(fails(format('select set_member_role(%L,%L)', (select id from organization_members where user_id = auth.uid()), 'admin')), 'member cannot self promote');
select ok(fails('update subscriptions set plan_name = ''pro'''), 'subscription is read only');
select ok((select count(*) from subscriptions) = 0, 'member cannot read billing');

reset role;
update organization_members set role = 'viewer' where user_id = '00000000-0000-0000-0000-00000000000c';
set role authenticated;
select ok(rows_changed('update organizations set name = ''Nope''') = 0, 'viewer cannot edit organisation');
select ok(rows_changed('delete from documents') = 0, 'viewer cannot delete documents');

set test.uid = '00000000-0000-0000-0000-00000000000a';
select ok(fails(format('select set_member_role(%L,null)', (select id from organization_members where user_id = auth.uid()))), 'last owner is kept');
select ok(fails(format('update organizations set created_by = null where id = %L', :'org_a')), 'protected columns locked');
select ok(rows_changed(format('delete from organizations where id = %L', :'org_a')) = 1, 'owner can delete organisation');

set test.uid = '00000000-0000-0000-0000-00000000000d';
select ok(fails('select create_workspace(''Delta'',''other'',''South Africa'')'), 'unverified user blocked');
reset role; set role anon;
select ok(fails('select * from organizations'), 'anonymous has no access');
