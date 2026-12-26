import { AuthShell } from "@/components/sections/auth-shell";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Get Started", "Preview of LUCKYWAY registration. Accounts are coming in a later phase.", "/register");

export default function Page() {
  return <AuthShell mode="register" title="Create your account" />;
}
