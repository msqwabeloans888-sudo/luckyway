"use server";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { Result } from "@/app/actions/auth";
import { requireUser } from "@/lib/auth";
import { friendly } from "@/lib/errors";

const text = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const list = (f: FormData, k: string) => f.getAll(k).map(String);

async function remember(id: string) {
  (await cookies()).set("lw_org", id, { httpOnly: true, secure: true, sameSite: "lax", maxAge: 31536000, path: "/" });
}

export async function createWorkspace(_: Result, f: FormData): Promise<Result> {
  const { supabase, user } = await requireUser();
  const saved = await supabase.from("profiles").update({ full_name: text(f, "full_name"), phone: text(f, "phone") || null, country: text(f, "country") }).eq("id", user.id);
  if (saved.error) return { error: friendly(saved.error) };
  const { data, error } = await supabase.rpc("create_workspace", {
    p_name: text(f, "company"), p_business_type: text(f, "business_type"), p_country: text(f, "country"), p_city: text(f, "city"),
    p_registration_number: text(f, "registration_number"), p_services: list(f, "services"), p_specialisations: list(f, "specialisations"), p_regions: list(f, "regions"),
  });
  if (error) return { error: friendly(error) };
  await remember(data as string);
  redirect("/dashboard");
}

export async function switchOrganization(f: FormData) {
  const { supabase, user } = await requireUser();
  const id = text(f, "organization_id");
  const { data } = await supabase.from("organization_members").select("organization_id")
    .eq("organization_id", id).eq("user_id", user.id).eq("membership_status", "active").maybeSingle();
  if (data) await remember(id);
  redirect("/dashboard");
}

export async function updateProfile(_: Result, f: FormData): Promise<Result> {
  const { supabase, user } = await requireUser();
  const { error } = await supabase.from("profiles").update({
    full_name: text(f, "full_name"), phone: text(f, "phone") || null, country: text(f, "country") || null, timezone: text(f, "timezone"),
  }).eq("id", user.id);
  if (error) return { error: friendly(error) };
  revalidatePath("/dashboard", "layout");
  return { message: "Your details have been saved." };
}

export async function updateCompany(_: Result, f: FormData): Promise<Result> {
  const { supabase } = await requireUser();
  const optional = (k: string) => text(f, k) || null;
  const website = text(f, "website");
  // RLS only lets owners and admins change this; anyone else updates zero rows.
  const { data, error } = await supabase.from("organizations").update({
    name: text(f, "name"), city: optional("city"), registration_number: optional("registration_number"),
    email: optional("email"), phone: optional("phone"), website: website ? (/^https?:\/\//i.test(website) ? website : `https://${website}`) : null,
  }).eq("id", text(f, "organization_id")).select("id");
  if (error) return { error: friendly(error) };
  if (!data.length) return { error: "You do not have permission to edit this company." };
  revalidatePath("/dashboard", "layout");
  return { message: "Company details have been saved." };
}
