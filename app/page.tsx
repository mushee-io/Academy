import Link from "next/link";
import { Card, CardContent, CardHeader } from "./components/card";
import { Button } from "./components/button";
import { ArrowRight, Lock, Radar, Sparkles, ShieldCheck, Layers } from "lucide-react";

export default function Home() {
  return (
    <div className="py-12">
      <section className="relative">
        <div className="pointer-events-none absolute -left-10 -top-10 h-56 w-56 rounded-full bg-mushee-brown opacity-60 blur-2xl" />
        <div className="pointer-events-none absolute -right-10 top-8 h-64 w-64 rounded-full bg-red-100 opacity-70 blur-2xl" />

        <div className="relative space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-700 shadow-soft">
            <span className="h-2 w-2 rounded-full bg-mushee-red" />
            Mushee • mushee.xyz • @mushee_io
          </div>

          <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-6xl">
            Build with <span className="text-mushee-red">privacy</span>. Move with precision.
          </h1>

          <p className="max-w-2xl text-pretty text-base leading-relaxed text-zinc-600 md:text-lg">
            <span className="font-semibold text-zinc-900">Tagline:</span>{" "}
            <span className="text-zinc-900">“Private intel. Clean execution.”</span>{" "}
            A working demo surface: wallet connect, vault pairing, and a privacy relay UX — crafted to feel premium and original.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link href="/dashboard">
              <Button>
                Enter Dashboard <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/vault">
              <Button variant="secondary">
                Open Vault <Layers className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/privacy">
              <Button variant="ghost">
                Privacy Relay <Lock className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid gap-4 pt-8 md:grid-cols-3">
            <Card>
              <CardHeader
                title="Observatory"
                subtitle="Signals without the noise. Clean, fast decisions."
                right={<Radar className="h-5 w-5 text-mushee-red" />}
              />
              <CardContent className="text-sm text-zinc-600">
                A crisp surface for network hints, watchlists, and contextual explanations.
              </CardContent>
            </Card>

            <Card>
              <CardHeader
                title="Vault Pairing"
                subtitle="Token pairing + swap quotes (demo AMM)."
                right={<Sparkles className="h-5 w-5 text-mushee-red" />}
              />
              <CardContent className="text-sm text-zinc-600">
                Add liquidity, preview swap quotes, and track your simulated vault balance.
              </CardContent>
            </Card>

            <Card>
              <CardHeader
                title="Privacy Tools"
                subtitle="Anonymous-send UX (relay simulation)."
                right={<ShieldCheck className="h-5 w-5 text-mushee-red" />}
              />
              <CardContent className="text-sm text-zinc-600">
                Generate a note, relay it, and receive a receipt — designed for future on-chain privacy rails.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <Card>
          <CardHeader
            title="Pages inside"
            subtitle="Dashboard • Vault • Privacy • Library • Dystopia"
          />
          <CardContent className="grid gap-3 text-sm text-zinc-700 md:grid-cols-2">
            <ul className="space-y-2">
              <li>• Connect Wallet (RainbowKit + Wagmi)</li>
              <li>• Dashboard: signals, actions, context</li>
              <li>• Vault: balance + pairing demo</li>
            </ul>
            <ul className="space-y-2">
              <li>• Privacy: anonymous-send UX demo</li>
              <li>• Library: Observatory / Towers / Wiggle / Books / Index</li>
              <li>• Dystopia: a darker “world” landing page</li>
            </ul>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
