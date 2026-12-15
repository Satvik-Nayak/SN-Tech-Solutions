"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, Moon, Sparkles, Sun, X } from "lucide-react";
import { companyConfig } from "@/config/company";
import { useTheme } from "@/components/ui/theme-provider";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Services", href: "/#services" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Internships", href: "/#internships" },
  { label: "About", href: "/#about" },
  { label: "Founder", href: "/#founder" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#05070e]/85"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/#home" className="group flex items-center gap-3">
          <span className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-cyan-400/60 shadow-md shadow-cyan-500/20 transition group-hover:scale-105">
            <Image
              src={companyConfig.emblemPath}
              alt="SN Tech Solutions logo"
              fill
              className="object-cover"
            />
          </span>
          <span className="flex flex-col">
            <span className="font-display text-sm font-bold leading-none">
              {companyConfig.name}
            </span>
            <span className="mt-1 font-mono text-[10px] tracking-widest text-cyan-500">
              SALES · SERVICE · SUPPORT
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-200/60 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark and light mode"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/80 bg-white/70 text-slate-700 transition hover:border-cyan-500 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" />
            )}
          </button>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:opacity-95"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Get in touch</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/80 bg-white/70 text-slate-700 lg:hidden dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-slate-200/80 bg-white/95 px-4 py-4 backdrop-blur-xl lg:hidden dark:border-slate-800/80 dark:bg-[#05070e]/95">
          <nav className="grid grid-cols-2 gap-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-slate-200/70 px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-800 dark:text-slate-200"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
