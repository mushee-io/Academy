"use client";

import * as React from "react";
import { Card, CardContent, CardHeader } from "../components/card";
import { Button } from "../components/button";
import { Field, Input } from "../components/field";
import { Lock, Send, ShieldCheck } from "lucide-react";

function b64(s: string) {
  if (typeof window === "undefined") return "";
  return window.btoa(unescape(encodeURIComponent(s)));
}

export default function PrivacyPage() {
  const [to, setTo] = React.useState("0xRecipient");
  const [amount, setAmount] = React.useState("0.05");
  const [memo, setMemo] = React.useState("quiet transfer");
  const [status, setStatus] = React.useState<string>("");
  const [receipt, setReceipt] = React.useState<any>(null);

  async function relay() {
    setStatus("Creating note…");
    setReceipt(null);

    const note = {
      to,
      amount,
      memo,
      createdAt: new Date().toISOString(),
      // simple “sealed payload” demo (not real encryption)
      sealed: b64(JSON.stringify({ to, amount, memo })),
    };

    setStatus("Relaying…");
    const res = await fetch("/api/relay", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(note),
    });

    const data = await res.json();
    setReceipt(data);
    setStatus(res.ok ? "Done." : "Relay error.");
  }

  return (
    <div className="py-10 space-y-6">
      <div>
        <div className="text-xs font-semibold text-zinc-500">Privacy</div>
        <h2 className="text-2xl font-semibold tracking-tight">Anonymous Send (Demo Relay)</h2>
        <p className="mt-2 max-w-2xl text-sm text-zinc-600">
          This is a working UX demo: it generates a sealed note and relays it to an API endpoint,
          returning a receipt. It’s intentionally honest: not on-chain privacy yet — just the product surface.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader
            title="Compose"
            subtitle="Build the privacy surface first. Swap in real rails later."
            right={<Lock className="h-5 w-5 text-mushee-red" />}
          />
          <CardContent className="space-y-4">
            <div className="grid gap-3 md:grid-cols-2">
              <Field label="Recipient (label/address)">
                <Input value={to} onChange={(e) => setTo(e.target.value)} />
              </Field>
              <Field label="Amount">
                <Input value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="decimal" />
              </Field>
            </div>

            <Field label="Memo (optional)">
              <Input value={memo} onChange={(e) => setMemo(e.target.value)} />
            </Field>

            <div className="flex flex-wrap items-center gap-3">
              <Button onClick={relay}>
                Relay Note <Send className="h-4 w-4" />
              </Button>
              <div className="text-sm text-zinc-500">{status}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Receipt" subtitle="Server-side receipt for the demo relay." right={<ShieldCheck className="h-5 w-5 text-mushee-red" />} />
          <CardContent className="text-sm text-zinc-700">
            {receipt ? (
              <div className="space-y-2">
                <div className="rounded-xl border border-zinc-200 p-3">
                  <div className="text-xs text-zinc-500">Receipt ID</div>
                  <div className="font-semibold">{receipt.receiptId}</div>
                </div>
                <div className="rounded-xl border border-zinc-200 p-3">
                  <div className="text-xs text-zinc-500">Status</div>
                  <div className="font-semibold">{receipt.status}</div>
                </div>
                <div className="rounded-xl border border-zinc-200 p-3">
                  <div className="text-xs text-zinc-500">Preview</div>
                  <div className="break-words text-xs text-zinc-600">{receipt.preview}</div>
                </div>
              </div>
            ) : (
              <div className="text-zinc-500">No receipt yet.</div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
