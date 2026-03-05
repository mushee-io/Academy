"use client";
import * as React from "react";
import { cn } from "@/lib/format";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({ className, variant = "primary", ...props }: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed";
  const styles =
    variant === "primary"
      ? "bg-mushee-red text-white hover:brightness-95 shadow-soft"
      : variant === "secondary"
      ? "bg-mushee-brown text-zinc-900 hover:brightness-98 border border-zinc-200 shadow-soft"
      : "bg-transparent text-zinc-900 hover:bg-zinc-50 border border-zinc-200";

  return <button className={cn(base, styles, className)} {...props} />;
}
