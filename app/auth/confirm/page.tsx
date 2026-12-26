import { AuthShell } from "@/components/sections/auth-shell";

export const metadata = { title: "Confirm", robots: { index: false }, referrer: "no-referrer" as const };

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const params = await searchParams;
  const broken = params.error || !(params.code || params.token_hash);
  return <AuthShell mode={broken ? "resend" : "confirm"} title={broken ? "That link no longer works" : "Confirm it is you"} params={params} />;
}
