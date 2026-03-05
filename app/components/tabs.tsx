"use client";
import * as React from "react";
import { cn } from "@/lib/format";

export function Tabs({
  tabs,
  initialKey,
}: {
  initialKey: string;
  tabs: { key: string; label: string; content: React.ReactNode }[];
}) {
  const [active, setActive] = React.useState(initialKey);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActive(t.key)}
            className={cn(
              "rounded-xl border px-3 py-2 text-sm font-semibold transition",
              active === t.key
                ? "border-mushee-red bg-red-50 text-mushee-red"
                : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-soft">
        {tabs.find((t) => t.key === active)?.content}
      </div>
    </div>
  );
}
