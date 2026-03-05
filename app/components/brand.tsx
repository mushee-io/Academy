import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <div className="h-9 w-9 rounded-xl bg-mushee-red shadow-soft" />
      <div className="leading-tight">
        <div className="text-sm font-semibold tracking-tight">Mushee</div>
        <div className="text-xs text-zinc-500">Private intel. Clean execution.</div>
      </div>
    </Link>
  );
}
