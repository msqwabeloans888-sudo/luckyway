import { AuthShell } from "@/components/sections/auth-shell";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Get Started", "Create your LUCKYWAY account.", "/register");

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  return <AuthShell mode="register" title="Create your account" params={await searchParams} />;
}
