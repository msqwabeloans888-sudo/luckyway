import { AuthShell } from "@/components/sections/auth-shell";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Sign In", "Preview of the LUCKYWAY sign-in screen. Authentication is coming in a later phase.", "/sign-in");

export default function Page() {
  return <AuthShell mode="sign-in" title="Sign in to LUCKYWAY" />;
}
