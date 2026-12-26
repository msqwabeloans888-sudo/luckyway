"use client";
import Link from "next/link";
import { confirmLink, requestReset, resendVerification, setNewPassword, signIn, signUp } from "@/app/actions/auth";
import { ActionForm, Password } from "@/components/forms/action-form";
import { isEmail } from "@/components/forms/use-form";
import { Field, Input } from "@/components/ui/field";

export type AuthMode = "sign-in" | "register" | "forgot" | "resend" | "reset" | "confirm";

const link = "font-semibold text-gold-bright underline underline-offset-4";
const badEmail = (v: Record<string, string>) => (!isEmail(v.email) ? { email: "Enter an email address such as name@company.co.za." } : null);
const newPassword = (v: Record<string, string>) => ({
  ...(v.password.length < 10 && { password: "Use at least 10 characters." }),
  ...(v.confirm !== v.password && { confirm: "The passwords do not match." }),
});

export function AuthForm({ mode, params = {} }: { mode: AuthMode; params?: Record<string, string> }) {
  const email = (a11y: Parameters<Parameters<typeof ActionForm>[0]["children"]>[0], errors: Record<string, string>) => (
    <Field id="email" label="Work email" error={errors.email}><Input {...a11y("email")} type="email" autoComplete="email" /></Field>
  );

  if (mode === "confirm") return (
    <>
      <ActionForm action={confirmLink} submit="Continue">
        {() => ["code", "token_hash", "type", "flow"].map((k) => <input key={k} type="hidden" name={k} value={params[k] ?? ""} />)}
      </ActionForm>
      <p className="mt-6 text-sm text-silver"><Link className={link} href="/resend-verification">Resend verification</Link> or <Link className={link} href="/forgot-password">reset your password</Link></p>
    </>
  );

  if (mode === "reset") return (
    <ActionForm action={setNewPassword} submit="Save new password" validate={newPassword}>
      {(a11y, errors) => <>
        <Password a11y={a11y} errors={errors} label="New password" meter />
        <Password a11y={a11y} errors={errors} name="confirm" label="Confirm new password" />
      </>}
    </ActionForm>
  );

  if (mode === "forgot" || mode === "resend") return (
    <>
      <ActionForm action={mode === "forgot" ? requestReset : resendVerification} submit={mode === "forgot" ? "Send reset link" : "Resend verification"} validate={(v) => ({ ...badEmail(v) })}>
        {email}
      </ActionForm>
      <p className="mt-6 text-sm"><Link className={link} href="/sign-in">Back to sign in</Link></p>
    </>
  );

  if (mode === "register") return (
    <>
      <ActionForm action={signUp} submit="Create account" validate={(v) => ({
        ...(v.name.length < 2 && { name: "Enter your full name." }),
        ...badEmail(v),
        ...newPassword(v),
        ...(!v.terms && { terms: "Please accept the terms and conditions." }),
      })}>
        {(a11y, errors) => <>
          <Field id="name" label="Full name" error={errors.name}><Input {...a11y("name")} autoComplete="name" /></Field>
          {email(a11y, errors)}
          <Password a11y={a11y} errors={errors} meter />
          <Password a11y={a11y} errors={errors} name="confirm" label="Confirm password" />
          <div>
            <label className="flex gap-3 text-sm">
              <input {...a11y("terms")} type="checkbox" className="mt-0.5 size-4 accent-gold" />
              <span>I accept the <Link className={link} href="/terms" target="_blank">terms and conditions</Link> and <Link className={link} href="/privacy" target="_blank">privacy notice</Link>.</span>
            </label>
            {errors.terms && <p id="terms-error" className="mt-1.5 text-sm text-danger">{errors.terms}</p>}
          </div>
        </>}
      </ActionForm>
      <p className="mt-6 text-sm text-silver">Already have an account? <Link className={link} href="/sign-in">Sign In</Link></p>
      <p className="mt-2 text-sm text-silver">No verification email? <Link className={link} href="/resend-verification">Send it again</Link></p>
    </>
  );

  return (
    <>
      <ActionForm action={signIn} submit="Sign In" validate={(v) => ({ ...badEmail(v), ...(!v.password && { password: "Enter your password." }) })}>
        {(a11y, errors) => <>
          <input type="hidden" name="next" value={params.next ?? ""} />
          {email(a11y, errors)}
          <Password a11y={a11y} errors={errors} autoComplete="current-password" />
        </>}
      </ActionForm>
      <p className="mt-6 text-sm"><Link className={link} href="/forgot-password">Forgot password?</Link> · <Link className={link} href="/resend-verification">Resend verification</Link></p>
      <p className="mt-2 text-sm text-silver">New to LUCKYWAY? <Link className={link} href="/register">Get Started</Link></p>
    </>
  );
}
