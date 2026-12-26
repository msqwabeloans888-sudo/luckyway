"use client";
import { changePassword } from "@/app/actions/auth";
import { updateCompany, updateProfile } from "@/app/actions/workspace";
import { ActionForm, Password } from "@/components/forms/action-form";
import { Field, Input, Select } from "@/components/ui/field";
import type { Organization } from "@/lib/auth";
import { countries, timezones } from "@/lib/options";

export function ProfileForm({ profile }: { profile: { full_name: string; phone: string | null; country: string | null; timezone: string } }) {
  return (
    <ActionForm action={updateProfile} submit="Save details" validate={(v) => ({ ...(v.full_name.length < 2 && { full_name: "Enter your full name." }) })}>
      {(a11y, errors) => <>
        <Field id="full_name" label="Full name" error={errors.full_name}><Input {...a11y("full_name")} defaultValue={profile.full_name} autoComplete="name" /></Field>
        <Field id="phone" label="Phone number"><Input {...a11y("phone")} defaultValue={profile.phone ?? ""} type="tel" maxLength={40} /></Field>
        <Field id="country" label="Country"><Select {...a11y("country")} defaultValue={profile.country ?? ""}><option value="">Not set</option>{countries.map((c) => <option key={c}>{c}</option>)}</Select></Field>
        <Field id="timezone" label="Timezone"><Select {...a11y("timezone")} defaultValue={profile.timezone}>{timezones.map((c) => <option key={c}>{c}</option>)}</Select></Field>
      </>}
    </ActionForm>
  );
}

export function PasswordForm() {
  return (
    <ActionForm action={changePassword} submit="Change password" validate={(v) => ({
      ...(!v.current && { current: "Enter your current password." }),
      ...(v.password.length < 10 && { password: "Use at least 10 characters." }),
      ...(v.confirm !== v.password && { confirm: "The passwords do not match." }),
    })}>
      {(a11y, errors) => <>
        <Password a11y={a11y} errors={errors} name="current" label="Current password" autoComplete="current-password" />
        <Password a11y={a11y} errors={errors} label="New password" meter />
        <Password a11y={a11y} errors={errors} name="confirm" label="Confirm new password" />
      </>}
    </ActionForm>
  );
}

export function CompanyForm({ org }: { org: Organization }) {
  const fields = [["name", "Company name"], ["registration_number", "Registration number"], ["city", "City"], ["email", "Company email"], ["phone", "Company phone"], ["website", "Website"]] as const;
  return (
    <ActionForm key={org.id} action={updateCompany} submit="Save company" validate={(v) => ({ ...(v.name.length < 2 && { name: "Enter the company name." }) })}>
      {(a11y, errors) => <>
        <input type="hidden" name="organization_id" value={org.id} />
        {fields.map(([k, label]) => <Field key={k} id={k} label={label} error={errors[k]}><Input {...a11y(k)} defaultValue={org[k] ?? ""} /></Field>)}
      </>}
    </ActionForm>
  );
}
