import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const receiptId =
      "mshee_" + Math.random().toString(16).slice(2) + "_" + Date.now().toString(16);

    // keep a tiny preview for UI (never store sensitive info in real systems)
    const preview = typeof body?.sealed === "string" ? body.sealed.slice(0, 42) + "…" : "—";

    return NextResponse.json({
      status: "relayed",
      receiptId,
      preview,
      receivedAt: new Date().toISOString(),
    });
  } catch (e: any) {
    return NextResponse.json({ status: "error", message: "Invalid payload" }, { status: 400 });
  }
}
