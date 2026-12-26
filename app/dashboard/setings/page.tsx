import Link from "next/link";
import { signOut } from "@/app/actions/auth";
import { CompanyForm, PasswordForm, ProfileForm } from "@/components/forms/settings-forms";
import { Heading } from "@/components/sections/section";
import { Button } from "@/components/ui/button";
import { Card, Badge } from "@/components/ui/card";
import { getAccount } from "@/lib/auth";

export const metadata = { title: "Account settings", robots: { index: false } };

export default async function Page() {
  const { user, profile, memberships, current } = await getAccount();
  const canEdit = current && ["owner", "admin"].includes(current.role);
  return (
    <div className="container-x space-y-6 py-12">
      <Link href="/dashboard" className="text-sm text-gold-bright underline underline-offset-4">Back to dashboard</Link>
      <Heading as="h1" className="!text-4xl">Account settings</Heading>
      <p className="text-silver">{user.email} <Badge>{user.email_confirmed_at ? "Verified" : "Not verified"}</Badge></p>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Card><h2 className="mb-4 text-xl font-bold">Your details</h2><ProfileForm profile={profile} /></Card>
        <Card><h2 className="mb-4 text-xl font-bold">Password</h2><PasswordForm /></Card>
        {canEdit && <Card><h2 className="mb-4 text-xl font-bold">{current.organizations.name}</h2><CompanyForm org={current.organizations} /></Card>}
        <Card>
          <h2 className="mb-4 text-xl font-bold">Your organisations</h2>
          {memberships.length ? (
            <ul className="space-y-3">{memberships.map((m) => <li key={m.organizations.id} className="flex justify-between gap-3"><span>{m.organizations.name}</span><Badge>{m.role}</Badge></li>)}</ul>
          ) : <p className="text-silver">None yet. <Link className="text-gold-bright underline" href="/onboarding">Create a workspace</Link></p>}
          <form action={signOut} className="mt-6"><Button variant="outline">Sign out</Button></form>
        </Card>
      </div>
    </div>
  );
}
