import { OnboardingForm } from "@/components/forms/onboarding-form";
import { Heading } from "@/components/sections/section";
import { Card } from "@/components/ui/card";
import { getAccount } from "@/lib/auth";

export const metadata = { title: "Set up your workspace", robots: { index: false } };

export default async function Page() {
  const { profile } = await getAccount();
  return (
    <div className="horizon px-5 py-16">
      <div className="mx-auto max-w-2xl">
        <Heading as="h1" className="mb-6 !text-4xl">Set up your workspace</Heading>
        <Card><OnboardingForm fullName={profile.full_name} phone={profile.phone ?? ""} /></Card>
      </div>
    </div>
  );
}
