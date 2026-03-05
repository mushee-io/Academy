"use client";

import { Card, CardContent, CardHeader } from "../components/card";
import { Tabs } from "../components/tabs";
import { BookOpen, Building2, Telescope, Waves, LibraryBig } from "lucide-react";

function Panel({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <div className="text-mushee-red">{icon}</div>
        <div className="text-sm font-semibold">{title}</div>
      </div>
      <div className="text-sm leading-relaxed text-zinc-600">{children}</div>
    </div>
  );
}

export default function LibraryPage() {
  return (
    <div className="py-10 space-y-6">
      <div>
        <div className="text-xs font-semibold text-zinc-500">Library</div>
        <h2 className="text-2xl font-semibold tracking-tight">Index Library</h2>
        <p className="mt-2 max-w-2xl text-sm text-zinc-600">
          Tabs for Observatory, Towers, Wiggle, Books, and a master Index — designed like a private knowledge terminal.
        </p>
      </div>

      <Card>
        <CardHeader title="Sections" subtitle="Open the tabs. Everything stays clean and readable." />
        <CardContent>
          <Tabs
            initialKey="observatory"
            tabs={[
              {
                key: "observatory",
                label: "Observatory",
                content: (
                  <Panel title="Observatory" icon={<Telescope className="h-5 w-5" />}>
                    A place for signals and context. Quick “what’s happening” snapshots, risk hints, and chain summaries.
                    Think: the calm room above the noise.
                  </Panel>
                ),
              },
              {
                key: "towers",
                label: "Towers",
                content: (
                  <Panel title="Observatory Towers" icon={<Building2 className="h-5 w-5" />}>
                    A vertical view of the ecosystem: partners, protocols, communities, and the infrastructure layers.
                    Built for scanning opportunities fast.
                  </Panel>
                ),
              },
              {
                key: "wiggle",
                label: "Wiggle",
                content: (
                  <Panel title="Wiggle" icon={<Waves className="h-5 w-5" />}>
                    Market motion without charts everywhere. Short notes on volatility, liquidity shifts, and sentiment.
                    Minimal UI. Maximum signal.
                  </Panel>
                ),
              },
              {
                key: "books",
                label: "Books",
                content: (
                  <Panel title="Books" icon={<BookOpen className="h-5 w-5" />}>
                    Curated learning packs: wallets, DeFi basics, security, and “how not to get drained.”
                    Built as modules that can later map to GREED-style education tracks.
                  </Panel>
                ),
              },
              {
                key: "index",
                label: "Index",
                content: (
                  <Panel title="Master Index" icon={<LibraryBig className="h-5 w-5" />}>
                    The starting point: glossary, quick-start flows, safe onboarding steps, and “what to do next.”
                    This becomes your universal education surface across ecosystems.
                  </Panel>
                ),
              },
            ]}
          />
        </CardContent>
      </Card>
    </div>
  );
}
