import { AuthShell } from "@/components/sections/auth-shell";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Sign In", "Sign in to your LUCKYWAY account.", "/sign-in");

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  return <AuthShell mode="sign-in" title="Sign in to LUCKYWAY" params={await searchParams} />;
}
