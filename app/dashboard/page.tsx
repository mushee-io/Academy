"use client";

import { Card, CardContent, CardHeader } from "../components/card";
import { Button } from "../components/button";
import { useAccount, useBalance } from "wagmi";
import { fmt, shortAddr } from "@/lib/format";
import Link from "next/link";
import { Activity, ArrowRight, BookOpen, Lock, Vault as VaultIcon } from "lucide-react";

export default function DashboardPage() {
  const { address, isConnected } = useAccount();
  const bal = useBalance({ address });

  return (
    <div className="py-10 space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="text-xs font-semibold text-zinc-500">Dashboard</div>
          <h2 className="text-2xl font-semibold tracking-tight">Quiet power. Clean control.</h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600">
            Signals, wallet context, vault entrypoints, and privacy tools — all working end-to-end as a demo.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link href="/vault"><Button><VaultIcon className="h-4 w-4" /> Vault</Button></Link>
          <Link href="/privacy"><Button variant="secondary"><Lock className="h-4 w-4" /> Privacy</Button></Link>
          <Link href="/library"><Button variant="ghost"><BookOpen className="h-4 w-4" /> Library</Button></Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader
            title="Signal Feed"
            subtitle="A clean stream — “just enough” information to act."
            right={<Activity className="h-5 w-5 text-mushee-red" />}
          />
          <CardContent className="space-y-3 text-sm">
            {[
              { t: "Observatory ping", d: "Wallet activity clustered near Base + Arbitrum. Low risk." },
              { t: "Vault health", d: "Local vault positions stable. Pairing pool reserves updated." },
              { t: "Privacy relay", d: "Relay endpoint responding. Note receipts enabled." },
            ].map((x, i) => (
              <div key={i} className="rounded-xl border border-zinc-200 bg-white p-4">
                <div className="font-semibold">{x.t}</div>
                <div className="mt-1 text-zinc-600">{x.d}</div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader
            title="Wallet Context"
            subtitle={isConnected ? "Connected." : "Connect wallet to unlock live balances."}
          />
          <CardContent className="space-y-3 text-sm text-zinc-700">
            <div className="rounded-xl border border-zinc-200 p-4">
              <div className="text-xs text-zinc-500">Address</div>
              <div className="mt-1 font-semibold">{isConnected ? shortAddr(address) : "Not connected"}</div>
            </div>

            <div className="rounded-xl border border-zinc-200 p-4">
              <div className="text-xs text-zinc-500">Native balance</div>
              <div className="mt-1 font-semibold">
                {bal.data ? `${fmt(Number(bal.data.formatted), 6)} ${bal.data.symbol}` : "—"}
              </div>
            </div>

            <Link href="/vault" className="block">
              <Button className="w-full">
                Open Vault <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader title="Action Strip" subtitle="Minimal choices. Maximum confidence." />
        <CardContent className="flex flex-wrap gap-2">
          <Link href="/vault"><Button>Pair Tokens</Button></Link>
          <Link href="/privacy"><Button variant="secondary">Anonymous Send</Button></Link>
          <Link href="/library"><Button variant="ghost">Open Index Library</Button></Link>
        </CardContent>
      </Card>
    </div>
  );
}
