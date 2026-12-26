"use client";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { isEmail, useForm } from "@/components/forms/use-form";
import { site } from "@/lib/site";

export function ContactForm() {
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(null);
  const [copy, setCopy] = useState<"idle" | "busy" | "done" | "failed">("idle");
  const { errors, formProps, a11y } = useForm(
    (v) => ({
      ...(v.name.length < 2 && { name: "Enter your name." }),
      ...(!isEmail(v.email) && { email: "Enter an email address such as name@company.co.za." }),
      ...(!v.topic && { topic: "Choose a topic." }),
      ...(v.message.length < 20 && { message: "Write at least 20 characters so we can understand your question." }),
    }),
    (v) => {
      setCopy("idle");
      setDraft({ subject: `LUCKYWAY enquiry: ${v.topic}`, body: `${v.message}\n\nFrom: ${v.name} <${v.email}>${v.company ? `\nCompany: ${v.company}` : ""}` });
    },
  );

  async function copyDraft() {
    if (!draft) return;
    setCopy("busy");
    try { await navigator.clipboard.writeText(`${draft.subject}\n\n${draft.body}`); setCopy("done"); }
    catch { setCopy("failed"); }
  }

  return (
    <div>
      <form {...formProps} className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}><Input {...a11y("name")} autoComplete="name" /></Field>
        <Field id="email" label="Email" error={errors.email}><Input {...a11y("email")} type="email" autoComplete="email" /></Field>
        <Field id="company" label="Company (optional)"><Input {...a11y("company")} autoComplete="organization" /></Field>
        <Field id="topic" label="Topic" error={errors.topic}>
          <Select {...a11y("topic")} defaultValue=""><option value="" disabled>Choose a topic</option><option>General question</option><option>Early access</option><option>Enterprise pricing</option><option>Partnership</option></Select>
        </Field>
        <div className="sm:col-span-2"><Field id="message" label="Message" error={errors.message}><Textarea {...a11y("message")} /></Field></div>
        <div className="sm:col-span-2"><Button type="submit" size="lg">Prepare message</Button></div>
      </form>

      {draft && (
        <div role="status" className="mt-6 rounded-lg border border-gold/50 bg-gold/5 p-5">
          <h3 className="font-bold">Your message is ready. It has not been sent.</h3>
          <p className="mt-1 text-sm text-silver">{site.contactEmail ? "Open it in your email app to send it." : "This site has no inbox connected yet. Copy the message to keep it."}</p>
          <pre className="mt-4 whitespace-pre-wrap rounded border border-line bg-ink p-4 font-sans text-sm">{draft.subject}{"\n\n"}{draft.body}</pre>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {site.contactEmail && <Button asChild><a href={`mailto:${site.contactEmail}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}>Open email draft</a></Button>}
            <Button type="button" variant="outline" onClick={copyDraft} disabled={copy === "busy"}>
              {copy === "busy" && <Loader2 aria-hidden className="animate-spin" />}{copy === "done" ? "Copied" : "Copy message"}
            </Button>
            {copy === "failed" && <p className="text-sm text-danger">Copying is blocked in this browser. Select the text above and copy it.</p>}
          </div>
        </div>
      )}
    </div>
  );
}
