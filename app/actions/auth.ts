"use server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { friendly } from "@/lib/errors";
import { requireUser } from "@/lib/auth";
import { isConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export type Result = { error?: string; message?: string };

const field = (f: FormData, k: string) => String(f.get(k) ?? "");
const notReady: Result = { error: "Accounts are not switched on yet. Please try again later." };
const origin = async () => (await headers()).get("origin") ?? process.env.NEXT_PUBLIC_SITE_URL ?? "https://luckyway.co.za";
const safeNext = (p: string) => (/^\/(dashboard|onboarding)(\/[a-z-]*)?$/.test(p) ? p : "/dashboard");

export async function signUp(_: Result, f: FormData): Promise<Result> {
  if (!isConfigured) return notReady;
  const password = field(f, "password");
  if (password.length < 10 || password !== field(f, "confirm")) return { error: "Check that your passwords match and have at least 10 characters." };
  if (!f.get("terms")) return { error: "Please accept the terms and conditions." };
  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email: field(f, "email").trim(),
    password,
    options: {
      data: { full_name: field(f, "name").trim(), terms_accepted_at: new Date().toISOString() },
      emailRedirectTo: `${await origin()}/auth/confirm?flow=signup`,
    },
  });
  if (error) return { error: friendly(error) };
  return { message: "Check your email for a verification link. If you already have an account, sign in or reset your password instead." };
}

export async function signIn(_: Result, f: FormData): Promise<Result> {
  if (!isConfigured) return notReady;
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email: field(f, "email").trim(), password: field(f, "password") });
  if (error) return { error: friendly(error) };
  redirect(safeNext(field(f, "next")));
}

export async function resendVerification(_: Result, f: FormData): Promise<Result> {
  if (!isConfigured) return notReady;
  const supabase = await createClient();
  const { error } = await supabase.auth.resend({ type: "signup", email: field(f, "email").trim(), options: { emailRedirectTo: `${await origin()}/auth/confirm?flow=signup` } });
  if (error) return { error: friendly(error) };
  return { message: "If that address is waiting for verification, a new link is on its way." };
}

export async function requestReset(_: Result, f: FormData): Promise<Result> {
  if (!isConfigured) return notReady;
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(field(f, "email").trim(), { redirectTo: `${await origin()}/auth/confirm?flow=recovery` });
  if (error) return { error: friendly(error) };
  return { message: "If that address has an account, a password reset link is on its way." };
}

/** Runs on a button press, so email scanners that open links do not use them up. */
export async function confirmLink(_: Result, f: FormData): Promise<Result> {
  if (!isConfigured) return notReady;
  const supabase = await createClient();
  const code = field(f, "code");
  const type = field(f, "type") as EmailOtpType;
  const { data, error } = code
    ? await supabase.auth.exchangeCodeForSession(code)
    : await supabase.auth.verifyOtp({ token_hash: field(f, "token_hash"), type });
  if (error || !data.user) return { error: "This link has expired, was already used, or was opened in a different browser. Request a new link, or try signing in." };
  if (field(f, "flow") === "recovery" || type === "recovery") {
    (await cookies()).set("lw_recovery", data.user.id, { httpOnly: true, secure: true, sameSite: "lax", maxAge: 900, path: "/" });
    redirect("/reset-password");
  }
  redirect("/onboarding");
}

export async function setNewPassword(_: Result, f: FormData): Promise<Result> {
  const { supabase, user } = await requireUser();
  const store = await cookies();
  if (store.get("lw_recovery")?.value !== user.id) return { error: "This reset has expired. Request a new link." };
  const password = field(f, "password");
  if (password.length < 10 || password !== field(f, "confirm")) return { error: "Check that your passwords match and have at least 10 characters." };
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: friendly(error) };
  store.delete("lw_recovery");
  redirect("/dashboard");
}

export async function changePassword(_: Result, f: FormData): Promise<Result> {
  const { supabase, user } = await requireUser();
  const password = field(f, "password");
  if (password.length < 10 || password !== field(f, "confirm")) return { error: "Check that your passwords match and have at least 10 characters." };
  const check = await supabase.auth.signInWithPassword({ email: user.email!, password: field(f, "current") });
  if (check.error) return { error: "Your current password is not correct." };
  const { error } = await supabase.auth.updateUser({ password });
  return error ? { error: friendly(error) } : { message: "Your password has been changed." };
}

export async function signOut() {
  if (isConfigured) await (await createClient()).auth.signOut();
  const store = await cookies();
  store.delete("lw_org");
  store.delete("lw_recovery");
  redirect("/");
}
