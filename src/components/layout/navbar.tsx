"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { companyConfig } from "@/config/company";
import { ThemeModeSwitch, ThemePicker } from "@/components/ui/theme-picker";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Internships", href: "/#internships" },
  { label: "About", href: "/#about" },
];

export function Navbar() {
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
        "sn-navbar fixed left-0 right-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "sn-navbar-compact"
          : "sn-navbar-top"
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
        <Link href="/#home" className="group flex min-w-0 items-center gap-2.5">
          <span className="relative shrink-0 h-10 w-10 overflow-hidden rounded-full ring-1 ring-[rgb(var(--text)/0.2)] transition group-hover:scale-105">
            <Image
              src={companyConfig.emblemPath}
              alt="SN Tech Solutions logo"
              fill
              className="object-cover"
            />
          </span>
          <span className="flex flex-col">
            <span className="font-display text-sm font-bold leading-tight">
              {companyConfig.name}
            </span>
            <span className="sn-nav-tagline mt-1 text-[10px] tracking-wide sn-accent">
              SALES · SERVICE · SUPPORT
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-200/60 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <ThemeModeSwitch />
          <ThemePicker />

          <Link
            href="/#contact"
            aria-label="Get in touch"
            className="theme-action hidden items-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold transition hover:opacity-95 md:inline-flex sm:px-4"
          >
            <span>Get in touch</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu" aria-controls="mobile-navigation"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/80 bg-white/70 text-slate-700 lg:hidden dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-slate-200/80 bg-[rgb(var(--surface)/0.95)] px-4 py-4 backdrop-blur-xl lg:hidden dark:border-slate-800/80">
          <nav id="mobile-navigation" className="grid grid-cols-2 gap-2" aria-label="Mobile navigation">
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
            <Link href="/#contact" onClick={() => setMobileOpen(false)} className="theme-action rounded-md px-3 py-2 text-sm font-semibold">Contact</Link>
            <Link href="/#founder" onClick={() => setMobileOpen(false)} className="rounded-md border px-3 py-2 text-sm">Founder</Link>
            <Link href="/#faq" onClick={() => setMobileOpen(false)} className="rounded-md border px-3 py-2 text-sm">FAQ</Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
