import Link from "next/link";
import { Card, CardContent, CardHeader } from "../components/card";
import { Button } from "../components/button";
import { AlertTriangle, ArrowRight, Eye, Signal, Skull } from "lucide-react";

export default function DystopiaPage() {
  return (
    <div className="py-12">
      <section className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-crisp">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-mushee-brown opacity-60 blur-3xl" />
          <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-red-200 opacity-50 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.06)_1px,transparent_0)] [background-size:24px_24px] opacity-40" />
        </div>

        <div className="relative p-8 md:p-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-700">
            <span className="h-2 w-2 rounded-full bg-mushee-red" />
            Dystopia Surface • “The City Under the Chain”
          </div>

          <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            The network is loud. <span className="text-mushee-red">Mushee stays quiet.</span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 md:text-base">
            A separate landing page vibe: dystopian, minimal, private. No glass UI — just clean edges, red accents,
            and milky brown warmth. This is a “world” page that feels cinematic without being corny.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/dashboard"><Button>Enter Control <ArrowRight className="h-4 w-4" /></Button></Link>
            <Link href="/privacy"><Button variant="secondary">Run Relay <Eye className="h-4 w-4" /></Button></Link>
            <Link href="/vault"><Button variant="ghost">Vault <Signal className="h-4 w-4" /></Button></Link>
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader title="Threat Model" subtitle="Assume everything is watched. Build anyway." right={<AlertTriangle className="h-5 w-5 text-mushee-red" />} />
          <CardContent className="text-sm text-zinc-600">
            Privacy isn’t a feature. It’s the default. This page exists to sell that feeling.
          </CardContent>
        </Card>
        <Card>
          <CardHeader title="The Towers" subtitle="Observatory above the chaos." right={<Eye className="h-5 w-5 text-mushee-red" />} />
          <CardContent className="text-sm text-zinc-600">
            Library sections map the world: Observatory, Towers, Wiggle, Books, Index.
          </CardContent>
        </Card>
        <Card>
          <CardHeader title="Cold Start" subtitle="Everything works as a demo, instantly." right={<Skull className="h-5 w-5 text-mushee-red" />} />
          <CardContent className="text-sm text-zinc-600">
            Wallet connect + native balance + pairing simulation + relay receipts. No dead buttons.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
