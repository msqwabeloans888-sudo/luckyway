import Image from "next/image";
import { Heading } from "@/components/sections/section";
import { AuthForm, type AuthMode } from "@/components/forms/auth-form";
import { site } from "@/lib/site";

export function AuthShell({ mode, title, params }: { mode: AuthMode; title: string; params?: Record<string, string> }) {
  return (
    <div className="grid min-h-[80vh] lg:grid-cols-2">
      <div className="relative hidden border-r border-line lg:block">
        <Image src="/images/haul-truck.jpg" alt="Yellow mining haul truck at sunset in front of a networked globe" fill sizes="50vw" priority className="object-cover object-center" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/90 via-transparent to-ink/60" />
        <p className="display gold-text absolute inset-x-10 top-16 text-6xl">{site.tagline}</p>
      </div>
      <div className="flex items-center justify-center px-5 py-16">
        <div className="w-full max-w-md">
          <Heading as="h1" className="mb-6 !text-4xl">{title}</Heading>
          <AuthForm mode={mode} params={params} />
        </div>
      </div>
    </div>
  );
}
