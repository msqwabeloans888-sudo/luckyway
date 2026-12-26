-- LUCKYWAY Phase 3: schema, row level security, functions and private storage.
create schema if not exists private;

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text not null default '' check (length(full_name) <= 120),
  email text not null,
  phone text check (length(phone) <= 40),
  avatar_url text,
  country text check (length(country) <= 80),
  timezone text not null default 'Africa/Johannesburg' check (length(timezone) <= 64),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 2 and 160),
  slug text not null unique,
  business_type text not null check (business_type in ('construction_contractor','mining_contractor','mining_supplier','construction_supplier','subcontractor','engineering_services','other')),
  registration_number text check (length(registration_number) <= 60),
  industry text check (length(industry) <= 80),
  country text not null check (length(country) <= 80),
  city text check (length(city) <= 80),
  website text check (website is null or website ~* '^https?://'),
  email text check (length(email) <= 160),
  phone text check (length(phone) <= 40),
  created_by uuid references auth.users on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index organizations_no_duplicates on public.organizations (created_by, lower(name));

create table public.organization_members (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  role text not null check (role in ('owner','admin','manager','member','viewer')),
  membership_status text not null default 'active' check (membership_status in ('active','suspended')),
  created_at timestamptz not null default now(),
  unique (organization_id, user_id)
);
create index on public.organization_members (user_id);

create table public.organization_invitations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations on delete cascade,
  email text not null check (email = lower(email)),
  role text not null check (role in ('admin','manager','member','viewer')),
  invitation_token_hash text not null unique,
  expires_at timestamptz not null default now() + interval '7 days',
  accepted_at timestamptz,
  invited_by uuid references auth.users on delete set null,
  created_at timestamptz not null default now()
);
create index on public.organization_invitations (organization_id);

create table public.contractor_profiles (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null unique references public.organizations on delete cascade,
  company_description text check (length(company_description) <= 4000),
  specialisations text[] not null default '{}',
  services text[] not null default '{}',
  years_of_experience int check (years_of_experience between 0 and 200),
  operating_regions text[] not null default '{}',
  certifications text[] not null default '{}',
  insurance_status text not null default 'not_provided' check (insurance_status in ('not_provided','current','expired')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.documents (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations on delete cascade,
  uploaded_by uuid references auth.users on delete set null,
  document_name text not null,
  document_type text not null check (document_type in ('registration','certification','insurance','tender')),
  storage_path text not null unique,
  expiry_date date,
  created_at timestamptz not null default now(),
  check (storage_path like organization_id::text || '/%')
);
create index on public.documents (organization_id);

create table public.opportunities (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  industry text,
  country text,
  location text,
  source_name text,
  source_url text,
  closing_date timestamptz,
  status text not null default 'open' check (status in ('open','closed','cancelled','awarded')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.opportunities (status, closing_date);

create table public.saved_opportunities (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations on delete cascade,
  opportunity_id uuid not null references public.opportunities on delete cascade,
  saved_by uuid references auth.users on delete set null,
  created_at timestamptz not null default now(),
  unique (organization_id, opportunity_id)
);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null unique references public.organizations on delete cascade,
  plan_name text not null default 'free',
  subscription_status text not null default 'inactive' check (subscription_status in ('inactive','trialing','active','past_due','cancelled')),
  billing_provider text,
  provider_customer_id text,
  provider_subscription_id text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  title text not null,
  message text not null,
  notification_type text not null default 'info' check (notification_type in ('info','warning','action')),
  read_at timestamptz,
  created_at timestamptz not null default now()
);
create index on public.notifications (user_id, organization_id);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations on delete cascade,
  actor_user_id uuid,
  action text not null,
  resource_type text not null,
  resource_id uuid,
  created_at timestamptz not null default now()
);
create index on public.audit_logs (organization_id, created_at desc);

-- Helpers (security definer, so membership policies never recurse)
create function private.has_role(org uuid, roles text[] default array['owner','admin','manager','member','viewer'])
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.organization_members m
    where m.organization_id = org and m.user_id = (select auth.uid())
      and m.membership_status = 'active' and m.role = any(roles));
$$;

create function private.folder_role(folder text, roles text[])
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.organization_members m
    where m.organization_id::text = folder and m.user_id = (select auth.uid())
      and m.membership_status = 'active' and m.role = any(roles));
$$;

create function private.touch() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;

create function private.sync_profile() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, coalesce(new.email, ''), left(coalesce(new.raw_user_meta_data->>'full_name', ''), 120))
  on conflict (id) do update set email = excluded.email;
  return new;
end $$;
create trigger on_auth_user after insert or update of email on auth.users for each row execute function private.sync_profile();
insert into public.profiles (id, email, full_name)
  select id, coalesce(email, ''), left(coalesce(raw_user_meta_data->>'full_name', ''), 120) from auth.users
  on conflict (id) do nothing;

create function private.audit() returns trigger language plpgsql security definer set search_path = '' as $$
declare r jsonb := to_jsonb(case when tg_op = 'DELETE' then old else new end);
        org uuid := coalesce(r->>'organization_id', r->>'id')::uuid;
begin
  if exists (select 1 from public.organizations where id = org) then
    insert into public.audit_logs (organization_id, actor_user_id, action, resource_type, resource_id)
    values (org, auth.uid(), lower(tg_op), tg_table_name, (r->>'id')::uuid);
  end if;
  return null;
end $$;

do $$ declare t text; begin
  foreach t in array array['profiles','organizations','contractor_profiles','opportunities','subscriptions'] loop
    execute format('create trigger touch before update on public.%I for each row execute function private.touch()', t);
  end loop;
  foreach t in array array['organizations','organization_members','organization_invitations','contractor_profiles','documents'] loop
    execute format('create trigger audit after insert or update or delete on public.%I for each row execute function private.audit()', t);
  end loop;
  foreach t in array array['profiles','organizations','organization_members','organization_invitations','contractor_profiles','documents','opportunities','saved_opportunities','subscriptions','notifications','audit_logs'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
  end loop;
end $$;

-- Grants are column by column so ids, roles and billing fields cannot be rewritten.
grant select on public.profiles, public.organizations, public.organization_members, public.contractor_profiles,
  public.documents, public.opportunities, public.saved_opportunities, public.subscriptions, public.notifications, public.audit_logs to authenticated;
grant select (id, organization_id, email, role, expires_at, accepted_at, invited_by, created_at) on public.organization_invitations to authenticated;
grant update (full_name, phone, avatar_url, country, timezone) on public.profiles to authenticated;
grant update (name, business_type, registration_number, industry, country, city, website, email, phone) on public.organizations to authenticated;
grant delete on public.organizations, public.organization_invitations, public.documents, public.saved_opportunities to authenticated;
grant insert (organization_id, company_description, specialisations, services, years_of_experience, operating_regions, certifications, insurance_status) on public.contractor_profiles to authenticated;
grant update (company_description, specialisations, services, years_of_experience, operating_regions, certifications, insurance_status) on public.contractor_profiles to authenticated;
grant insert (organization_id, uploaded_by, document_name, document_type, storage_path, expiry_date) on public.documents to authenticated;
grant update (document_name, document_type, expiry_date) on public.documents to authenticated;
grant insert (organization_id, opportunity_id, saved_by) on public.saved_opportunities to authenticated;
grant update (read_at) on public.notifications to authenticated;

create policy own_read on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy own_update on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy org_read on public.organizations for select to authenticated using (private.has_role(id));
create policy org_update on public.organizations for update to authenticated using (private.has_role(id, array['owner','admin'])) with check (private.has_role(id, array['owner','admin']));
create policy org_delete on public.organizations for delete to authenticated using (private.has_role(id, array['owner']));

create policy members_read on public.organization_members for select to authenticated using (user_id = (select auth.uid()) or private.has_role(organization_id));

create policy invites_read on public.organization_invitations for select to authenticated using (private.has_role(organization_id, array['owner','admin']));
create policy invites_revoke on public.organization_invitations for delete to authenticated using (private.has_role(organization_id, array['owner','admin']));

create policy contractor_read on public.contractor_profiles for select to authenticated using (private.has_role(organization_id));
create policy contractor_insert on public.contractor_profiles for insert to authenticated with check (private.has_role(organization_id, array['owner','admin']));
create policy contractor_update on public.contractor_profiles for update to authenticated using (private.has_role(organization_id, array['owner','admin'])) with check (private.has_role(organization_id, array['owner','admin']));

create policy docs_read on public.documents for select to authenticated using (private.has_role(organization_id));
create policy docs_insert on public.documents for insert to authenticated with check (uploaded_by = (select auth.uid()) and private.has_role(organization_id, array['owner','admin','manager']));
create policy docs_update on public.documents for update to authenticated using (private.has_role(organization_id, array['owner','admin','manager'])) with check (private.has_role(organization_id, array['owner','admin','manager']));
create policy docs_delete on public.documents for delete to authenticated using (private.has_role(organization_id, array['owner','admin','manager']));

create policy opps_read on public.opportunities for select to authenticated using (true);

create policy saved_read on public.saved_opportunities for select to authenticated using (private.has_role(organization_id));
create policy saved_insert on public.saved_opportunities for insert to authenticated with check (saved_by = (select auth.uid()) and private.has_role(organization_id, array['owner','admin','manager','member']));
create policy saved_delete on public.saved_opportunities for delete to authenticated using (private.has_role(organization_id, array['owner','admin','manager','member']));

create policy subs_read on public.subscriptions for select to authenticated using (private.has_role(organization_id, array['owner','admin']));

create policy notes_read on public.notifications for select to authenticated using (user_id = (select auth.uid()) and private.has_role(organization_id));
create policy notes_update on public.notifications for update to authenticated using (user_id = (select auth.uid()) and private.has_role(organization_id)) with check (user_id = (select auth.uid()));

create policy audit_read on public.audit_logs for select to authenticated using (private.has_role(organization_id, array['owner','admin']));

-- Workspace creation: atomic, and safe to retry.
create function public.create_workspace(p_name text, p_business_type text, p_country text, p_city text default null,
  p_registration_number text default null, p_services text[] default '{}', p_specialisations text[] default '{}', p_regions text[] default '{}')
returns uuid language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); org uuid; n text := trim(p_name);
begin
  if uid is null or not exists (select 1 from auth.users where id = uid and email_confirmed_at is not null) then
    raise exception 'verified_account_required';
  end if;
  perform pg_advisory_xact_lock(hashtextextended(uid::text, 0));
  select id into org from public.organizations where created_by = uid and lower(name) = lower(n);
  if org is not null then
    if private.has_role(org) then return org; end if;
    raise exception 'workspace_name_used';
  end if;
  if (select count(*) from public.organizations where created_by = uid) >= 10 then raise exception 'workspace_limit'; end if;
  org := gen_random_uuid();
  insert into public.organizations (id, name, slug, business_type, country, city, registration_number, created_by)
  values (org, n, trim(both '-' from regexp_replace(lower(n), '[^a-z0-9]+', '-', 'g')) || '-' || left(org::text, 8),
    p_business_type, p_country, nullif(p_city, ''), nullif(p_registration_number, ''), uid);
  insert into public.organization_members (organization_id, user_id, role) values (org, uid, 'owner');
  insert into public.contractor_profiles (organization_id, services, specialisations, operating_regions)
  values (org, p_services, p_specialisations, p_regions);
  insert into public.subscriptions (organization_id) values (org);
  return org;
end $$;

create function public.create_invitation(p_org uuid, p_email text, p_role text)
returns text language plpgsql security definer set search_path = '' as $$
declare token text := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
begin
  if not private.has_role(p_org, case when p_role = 'admin' then array['owner'] else array['owner','admin'] end) then
    raise exception 'not_allowed';
  end if;
  insert into public.organization_invitations (organization_id, email, role, invitation_token_hash, invited_by)
  values (p_org, lower(trim(p_email)), p_role, encode(sha256(convert_to(token, 'UTF8')), 'hex'), auth.uid());
  return token;
end $$;

create function public.accept_invitation(p_token text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare inv public.organization_invitations;
begin
  select * into inv from public.organization_invitations
   where invitation_token_hash = encode(sha256(convert_to(p_token, 'UTF8')), 'hex') for update;
  if inv.id is null or inv.accepted_at is not null or inv.expires_at <= now() or not exists (
    select 1 from auth.users where id = auth.uid() and lower(email) = inv.email and email_confirmed_at is not null
  ) then raise exception 'invalid_invitation'; end if;
  update public.organization_invitations set accepted_at = now() where id = inv.id;
  insert into public.organization_members (organization_id, user_id, role)
  values (inv.organization_id, auth.uid(), inv.role) on conflict (organization_id, user_id) do nothing;
  return inv.organization_id;
end $$;

-- p_role null removes the member.
create function public.set_member_role(p_member uuid, p_role text)
returns void language plpgsql security definer set search_path = '' as $$
declare m public.organization_members;
begin
  select * into m from public.organization_members where id = p_member;
  if m.id is null then raise exception 'not_allowed'; end if;
  perform 1 from public.organizations where id = m.organization_id for update;
  select * into m from public.organization_members where id = p_member;
  if not private.has_role(m.organization_id, array['owner']) and not (
       private.has_role(m.organization_id, array['admin'])
       and m.role in ('manager','member','viewer')
       and (p_role is null or p_role in ('manager','member','viewer'))
  ) then raise exception 'not_allowed'; end if;
  if m.role = 'owner' and p_role is distinct from 'owner' and
     (select count(*) from public.organization_members where organization_id = m.organization_id and role = 'owner' and membership_status = 'active') < 2
  then raise exception 'last_owner'; end if;
  if p_role is null then delete from public.organization_members where id = p_member;
  else update public.organization_members set role = p_role where id = p_member; end if;
end $$;

revoke all on function public.create_workspace, public.create_invitation, public.accept_invitation, public.set_member_role from public, anon;
grant execute on function public.create_workspace, public.create_invitation, public.accept_invitation, public.set_member_role to authenticated;
revoke all on all functions in schema private from public, anon;
grant usage on schema private to authenticated;
grant execute on function private.has_role, private.folder_role to authenticated;

-- Private storage. Object path: <organization_id>/<file name>
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
select b, b, false, 10485760, array['application/pdf','image/png','image/jpeg']
from unnest(array['company-registration','certifications','insurance-records','tender-documents']) b
on conflict (id) do nothing;

create policy lw_files_read on storage.objects for select to authenticated using (
  bucket_id in ('company-registration','certifications','insurance-records','tender-documents')
  and private.folder_role((storage.foldername(name))[1], array['owner','admin','manager','member','viewer']));
create policy lw_files_insert on storage.objects for insert to authenticated with check (
  bucket_id in ('company-registration','certifications','insurance-records','tender-documents')
  and private.folder_role((storage.foldername(name))[1], array['owner','admin','manager']));
create policy lw_files_update on storage.objects for update to authenticated using (
  bucket_id in ('company-registration','certifications','insurance-records','tender-documents')
  and private.folder_role((storage.foldername(name))[1], array['owner','admin','manager'])) with check (
  bucket_id in ('company-registration','certifications','insurance-records','tender-documents')
  and private.folder_role((storage.foldername(name))[1], array['owner','admin','manager']));
create policy lw_files_delete on storage.objects for delete to authenticated using (
  bucket_id in ('company-registration','certifications','insurance-records','tender-documents')
  and private.folder_role((storage.foldername(name))[1], array['owner','admin','manager']));
