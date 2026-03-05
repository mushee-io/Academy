"use client";

import Link from "next/link";
import { Brand } from "./brand";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { cn } from "@/lib/format";

const NavLink = ({ href, label }: { href: string; label: string }) => (
  <Link
    href={href}
    className={cn(
      "rounded-xl px-3 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900",
      "transition"
    )}
  >
    {label}
  </Link>
);

export function SiteNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <Brand />
          <nav className="hidden items-center gap-1 md:flex">
            <NavLink href="/dashboard" label="Dashboard" />
            <NavLink href="/vault" label="Vault" />
            <NavLink href="/privacy" label="Privacy" />
            <NavLink href="/library" label="Library" />
            <NavLink href="/dystopia" label="Dystopia" />
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link
            className="hidden rounded-xl border border-zinc-200 bg-mushee-brown px-3 py-2 text-sm font-semibold text-zinc-900 hover:brightness-98 md:inline-flex"
            href="https://x.com/mushee_io"
            target="_blank"
            rel="noreferrer"
          >
            @mushee_io
          </Link>

          <ConnectButton showBalance={false} chainStatus="icon" accountStatus="address" />
        </div>
      </div>
    </header>
  );
}
