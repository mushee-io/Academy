import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-14 border-t border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="text-sm font-semibold">
          Mushee <span className="text-zinc-400">•</span>{" "}
          <span className="text-zinc-600">UK Incorporated</span>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-600">
          <Link className="hover:text-zinc-900" href="https://mushee.xyz" target="_blank">
            mushee.xyz
          </Link>
          <span className="text-zinc-300">•</span>
          <Link className="hover:text-zinc-900" href="https://x.com/mushee_io" target="_blank">
            Twitter
          </Link>
        </div>
      </div>
    </footer>
  );
}
