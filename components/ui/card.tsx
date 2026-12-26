import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("panel rounded-2xl p-6", className)} {...props} />;
}
export function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("inline-block rounded-full border border-gold/40 bg-gold/10 px-2 py-0.5 text-xs font-medium text-gold-bright", className)} {...props} />;
}
