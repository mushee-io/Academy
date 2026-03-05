"use client";

import * as React from "react";
import { Card, CardContent, CardHeader } from "../components/card";
import { Button } from "../components/button";
import { Field, Input, Select } from "../components/field";
import { useAccount, useBalance } from "wagmi";
import { fmt } from "@/lib/format";
import { Pool, addLiquidity, quoteSwap } from "@/lib/demo-amm";
import { readJSON, writeJSON } from "@/lib/storage";
import { Droplets, Repeat2, Vault as VaultIcon } from "lucide-react";

type VaultState = {
  vaultName: string;
  vaultBalanceUsd: number;
  pools: Pool[];
};

const KEY = "mushee:vault:v1";

const DEFAULT: VaultState = {
  vaultName: "Mushee Vault • Prime",
  vaultBalanceUsd: 12500,
  pools: [
    { id: "p1", tokenA: "TEN", tokenB: "USDC", reserveA: 12000, reserveB: 24000, feeBps: 30 },
    { id: "p2", tokenA: "SOL", tokenB: "USDC", reserveA: 200, reserveB: 30000, feeBps: 25 },
  ],
};

export default function VaultPage() {
  const { address, isConnected } = useAccount();
  const bal = useBalance({ address });

  const [state, setState] = React.useState<VaultState>(() => readJSON(KEY, DEFAULT));
  const [poolId, setPoolId] = React.useState(state.pools[0]?.id ?? "p1");

  const pool = state.pools.find((p) => p.id === poolId) ?? state.pools[0];

  const [addA, setAddA] = React.useState("100");
  const [addB, setAddB] = React.useState("100");
  const [amountIn, setAmountIn] = React.useState("10");
  const [inSide, setInSide] = React.useState<"A" | "B">("A");

  React.useEffect(() => {
    writeJSON(KEY, state);
  }, [state]);

  const out = pool ? quoteSwap(pool, Number(amountIn || 0), inSide) : 0;

  function handleAdd() {
    if (!pool) return;
    const next = state.pools.map((p) =>
      p.id === pool.id ? addLiquidity(p, Number(addA || 0), Number(addB || 0)) : p
    );
    setState((s) => ({
      ...s,
      pools: next,
      vaultBalanceUsd: Math.round((s.vaultBalanceUsd + (Number(addA || 0) + Number(addB || 0)) * 0.5) * 100) / 100,
    }));
  }

  return (
    <div className="py-10 space-y-6">
      <div>
        <div className="text-xs font-semibold text-zinc-500">Vault</div>
        <h2 className="text-2xl font-semibold tracking-tight">{state.vaultName}</h2>
        <p className="mt-2 max-w-2xl text-sm text-zinc-600">
          A “works-in-hand” demo: wallet connect + native balance + simulated vault positions + token pairing.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader
            title="Vault Balance"
            subtitle="Simulated vault value updates when you add liquidity."
            right={<VaultIcon className="h-5 w-5 text-mushee-red" />}
          />
          <CardContent className="space-y-4">
            <div className="rounded-2xl border border-zinc-200 bg-mushee-brown/40 p-5">
              <div className="text-xs font-semibold text-zinc-600">Vault value (demo)</div>
              <div className="mt-1 text-3xl font-semibold tracking-tight">${fmt(state.vaultBalanceUsd, 2)}</div>
              <div className="mt-2 text-sm text-zinc-600">
                Connected wallet:{" "}
                <span className="font-semibold text-zinc-900">
                  {isConnected && bal.data ? `${fmt(Number(bal.data.formatted), 6)} ${bal.data.symbol}` : "—"}
                </span>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <Field label="Select pool" hint="Pair tokens for liquidity">
                <Select value={poolId} onChange={(e) => setPoolId(e.target.value)}>
                  {state.pools.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.tokenA}/{p.tokenB} • fee {p.feeBps / 100}%
                    </option>
                  ))}
                </Select>
              </Field>

              <div className="rounded-xl border border-zinc-200 p-4 text-sm">
                <div className="font-semibold">Pool reserves (demo)</div>
                <div className="mt-2 text-zinc-600">
                  {pool.tokenA}: <span className="font-semibold text-zinc-900">{fmt(pool.reserveA, 4)}</span>
                </div>
                <div className="text-zinc-600">
                  {pool.tokenB}: <span className="font-semibold text-zinc-900">{fmt(pool.reserveB, 4)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Quick Actions" subtitle="Add liquidity + quote swaps." />
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Droplets className="h-4 w-4 text-mushee-red" /> Add liquidity
              </div>

              <div className="grid gap-3">
                <Field label={`${pool.tokenA} amount`}>
                  <Input value={addA} onChange={(e) => setAddA(e.target.value)} inputMode="decimal" />
                </Field>
                <Field label={`${pool.tokenB} amount`}>
                  <Input value={addB} onChange={(e) => setAddB(e.target.value)} inputMode="decimal" />
                </Field>
                <Button onClick={handleAdd}>Add to pool</Button>
              </div>
            </div>

            <div className="h-px bg-zinc-100" />

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Repeat2 className="h-4 w-4 text-mushee-red" /> Swap quote
              </div>

              <Field label="Input side">
                <Select value={inSide} onChange={(e) => setInSide(e.target.value as any)}>
                  <option value="A">{pool.tokenA} → {pool.tokenB}</option>
                  <option value="B">{pool.tokenB} → {pool.tokenA}</option>
                </Select>
              </Field>

              <Field label="Amount in">
                <Input value={amountIn} onChange={(e) => setAmountIn(e.target.value)} inputMode="decimal" />
              </Field>

              <div className="rounded-xl border border-zinc-200 bg-white p-4 text-sm">
                <div className="text-xs text-zinc-500">Estimated output (demo)</div>
                <div className="mt-1 text-lg font-semibold">
                  {fmt(out, 6)} {inSide === "A" ? pool.tokenB : pool.tokenA}
                </div>
                <div className="mt-1 text-xs text-zinc-500">Includes fee. Constant-product simulation.</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader title="Notes" subtitle="This is a demo vault surface. Plug in real contracts later." />
        <CardContent className="text-sm text-zinc-600 space-y-2">
          <div>• Connect wallet is live via RainbowKit.</div>
          <div>• Balances use wagmi's native balance query.</div>
          <div>• Pairing is simulated locally so it always “works in hand” in demos.</div>
        </CardContent>
      </Card>
    </div>
  );
}
