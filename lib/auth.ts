import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export type Role = "owner" | "admin" | "manager" | "member" | "viewer";
export type Organization = {
  id: string; name: string; business_type: string; registration_number: string | null; industry: string | null;
  country: string; city: string | null; website: string | null; email: string | null; phone: string | null;
};

/** Server-side check against Supabase Auth. Every private page and action starts here. */
export const requireUser = cache(async () => {
  await cookies();
  if (!isConfigured) redirect("/sign-in");
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");
  return { supabase, user };
});

/** The signed-in user's profile and workspaces. RLS limits what can be returned. */
export async function getAccount() {
  const { supabase, user } = await requireUser();
  const [profile, members] = await Promise.all([
    supabase.from("profiles").select("full_name, phone, country, timezone").eq("id", user.id).single(),
    supabase.from("organization_members").select("role, organizations(*)").eq("user_id", user.id).eq("membership_status", "active").order("created_at"),
  ]);
  if (profile.error || members.error) throw new Error("We could not load your account. Please try again.");
  const memberships = members.data as unknown as { role: Role; organizations: Organization }[];
  const wanted = (await cookies()).get("lw_org")?.value;
  const current = memberships.find((m) => m.organizations.id === wanted) ?? memberships[0];
  return { supabase, user, profile: profile.data, memberships, current };
}
