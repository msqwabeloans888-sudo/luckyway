import { AuthShell } from "@/components/sections/auth-shell";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("New password", "Choose a new LUCKYWAY password.", "/reset-password");

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  return <AuthShell mode="reset" title="Choose a new password" params={await searchParams} />;
}
