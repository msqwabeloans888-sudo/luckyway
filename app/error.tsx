"use client";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/sections/section";

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <Section title="This page did not load" intro="Try loading it again. If it keeps failing, return later.">
      <Button onClick={reset}>Try again</Button>
    </Section>
  );
}
