import Link from "next/link";
import { Home, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-60" />
      <div className="glass-card relative z-10 max-w-lg rounded-3xl p-10 shadow-2xl">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-400">
          <Terminal className="h-7 w-7" />
        </div>
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
          404 Error
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold">Page Not Found</h1>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
          Return to SN Tech Solutions to explore our software, security, networking, and hardware services.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white"
        >
          <Home className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </main>
  );
}
