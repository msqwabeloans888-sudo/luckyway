import { AuthShell } from "@/components/sections/auth-shell";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Resend verification", "Get a new verification email.", "/resend-verification");

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  return <AuthShell mode="resend" title="Verify your email" params={await searchParams} />;
}
