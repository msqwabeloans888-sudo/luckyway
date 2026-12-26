import { AuthShell } from "@/components/sections/auth-shell";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Forgot password", "Reset your LUCKYWAY password.", "/forgot-password");

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  return <AuthShell mode="forgot" title="Reset your password" params={await searchParams} />;
}
