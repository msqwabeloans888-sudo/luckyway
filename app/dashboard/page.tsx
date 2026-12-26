import Link from "next/link";
import { signOut } from "@/app/actions/auth";
import { switchOrganization } from "@/app/actions/workspace";
import { DemoNotice, Heading } from "@/components/sections/section";
import { Button } from "@/components/ui/button";
import { Card, Badge } from "@/components/ui/card";
import { Select } from "@/components/ui/field";
import { getAccount } from "@/lib/auth";
import { businessTypes } from "@/lib/options";

export const metadata = { title: "Dashboard", robots: { index: false } };

function Rows({ items }: { items: [string, React.ReactNode][] }) {
  return <dl className="mt-4 divide-y divide-line">{items.map(([k, v]) => <div key={k} className="grid grid-cols-[9rem_1fr] gap-3 py-2 text-sm"><dt className="text-silver">{k}</dt><dd className="break-words">{v || "Not provided"}</dd></div>)}</dl>;
}

export default async function Page() {
  const { user, profile, memberships, current } = await getAccount();
  const org = current?.organizations;
  return (
    <div className="container-x space-y-6 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Heading as="h1" className="!text-4xl">Welcome, {profile.full_name || user.email}</Heading>
          <p className="mt-2 text-silver">{org?.name ?? "No business workspace yet"}</p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline" size="sm"><Link href="/dashboard/settings">Settings</Link></Button>
          <form action={signOut}><Button variant="ghost" size="sm">Sign out</Button></form>
        </div>
      </div>
      {memberships.length > 1 && (
        <form action={switchOrganization} className="flex max-w-md gap-2">
          <Select key={org!.id} name="organization_id" aria-label="Organisation" defaultValue={org!.id}>
            {memberships.map((m) => <option key={m.organizations.id} value={m.organizations.id}>{m.organizations.name}</option>)}
          </Select>
          <Button variant="outline">Switch</Button>
        </form>
      )}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-xl font-bold">Your account</h2>
          <Rows items={[["Email", user.email], ["Member since", new Date(user.created_at).toLocaleDateString("en-ZA", { dateStyle: "long", timeZone: profile.timezone })],
            ["Role", current && <Badge key="r">{current.role}</Badge>], ["Onboarding", org ? "Complete" : "Not completed"]]} />
        </Card>
        <Card>
          <h2 className="text-xl font-bold">Company profile</h2>
          {org ? (
            <Rows items={[["Name", org.name], ["Category", businessTypes[org.business_type]], ["Location", [org.city, org.country].filter(Boolean).join(", ")],
              ["Registration", org.registration_number], ["Website", org.website]]} />
          ) : (
            <><p className="my-4 text-silver">Create your business workspace to finish setting up.</p><Button asChild><Link href="/onboarding">Complete onboarding</Link></Button></>
          )}
        </Card>
      </div>
      <DemoNotice>Opportunities are still sample records, not live tenders. <Link className="underline" href="/opportunities">View the demo</Link>.</DemoNotice>
    </div>
  );
}
