"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Layers,
  MessageCircle,
  Phone,
  Server,
  Target,
  TrendingUp,
} from "lucide-react";
import { companyConfig } from "@/config/company";
import { ParticleField } from "@/components/ui/motion-effects";
import { cn } from "@/lib/utils";

function useTypingCycle(words: readonly string[]) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index] ?? "";
    if (!deleting && subIndex === current.length) {
      const pause = setTimeout(() => setDeleting(true), 1500);
      return () => clearTimeout(pause);
    }
    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }
    const timer = setTimeout(() => {
      setSubIndex((prev) => prev + (deleting ? -1 : 1));
    }, deleting ? 26 : 48);
    return () => clearTimeout(timer);
  }, [subIndex, index, deleting, words]);

  return words[index].slice(0, subIndex);
}

const ICONS = {
  target: Target,
  trending: TrendingUp,
  code: Code2,
  layers: Layers,
  server: Server,
};

export function HeroSection() {
  const typedText = useTypingCycle(companyConfig.heroTypingSpecialties);
  const [activeIdx, setActiveIdx] = useState<number>(-1);
  const activeVertical = activeIdx >= 0 ? companyConfig.verticalSummaries[activeIdx] : null;

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-tech-grid" />
      <div className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-[rgb(var(--theme-highlight)/0.2)] blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-[28rem] w-[28rem] rounded-full bg-[rgb(var(--theme-end)/0.2)] blur-[130px]" />
      <ParticleField />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7"
        >
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold text-cyan-600 dark:text-cyan-300">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-500" />
            </span>
            <span>Based in Ankola, Karnataka · Est. {companyConfig.founded}</span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]">
            Technology for{" "}
            <span className="text-gradient">growing businesses.</span>
          </h1>

          <div className="mt-4 flex min-h-[2rem] items-center gap-2 font-mono text-sm font-medium text-cyan-600 sm:text-base dark:text-cyan-400">
            <span>{typedText}</span>
            <span aria-hidden="true" className="inline-block h-5 w-[2px] animate-pulse bg-cyan-400" />
          </div>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {companyConfig.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 rounded-xl theme-action px-5 py-3 text-sm font-semibold shadow-lg transition hover:-translate-y-0.5 hover:opacity-95"
            >
              <span>Explore 60 Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={`tel:${companyConfig.alternatePhone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur transition hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100"
            >
              <Phone className="h-4 w-4 text-cyan-500" />
              <span>Call Us</span>
            </a>

            <a
              href={companyConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
            <span>Sales</span>
            <span className="text-cyan-500">&bull;</span>
            <span>Service</span>
            <span className="text-cyan-500">&bull;</span>
            <span>Support</span>
          </div>
        </motion.div>

        {/* Right Interactive 5-Division Hub Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="relative">
            <div className="animate-gradient-x absolute -inset-1 rounded-[28px] theme-gradient bg-[length:200%_200%] opacity-55 blur-lg" />
            <div className="glass-card relative rounded-[26px] p-5 shadow-2xl">
              <div className="mb-4 grid grid-cols-6 gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveIdx(-1)}
                  className={cn(
                    "flex flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-2 text-[10px] font-semibold transition",
                    activeIdx === -1
                      ? "bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow"
                      : "bg-white/60 text-slate-600 hover:text-cyan-500 dark:bg-slate-900/60 dark:text-slate-300"
                  )}
                >
                  <span className="font-display text-xs font-extrabold">SN</span>
                  <span className="truncate">Brand</span>
                </button>
                {companyConfig.verticalSummaries.map((v, i) => {
                  const Icon = ICONS[v.iconName];
                  const active = i === activeIdx;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setActiveIdx(i)}
                      className={cn(
                        "flex flex-col items-center gap-1 rounded-xl px-1.5 py-2 text-[10px] font-semibold transition",
                        active
                          ? "bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow"
                          : "bg-white/60 text-slate-600 hover:text-cyan-500 dark:bg-slate-900/60 dark:text-slate-300"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="truncate">{v.shortLabel.split(" ")[0]}</span>
                    </button>
                  );
                })}
              </div>

              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-slate-200/70 bg-[#05070e] dark:border-slate-800">
                <Image
                  src={activeVertical ? activeVertical.imagePath : "/images/solutions/software.jpg"}
                  alt={activeVertical ? activeVertical.title : "SN Tech Solutions — Smart Technology Solutions"}
                  fill
                  priority
                  className="object-cover"
                />
              </div>

              <div className="mt-4 rounded-2xl border border-slate-200/70 bg-white/70 p-4 dark:border-slate-800 dark:bg-slate-900/70">
                <p className="font-display text-base font-bold">
                  {activeVertical ? activeVertical.title : "SN Tech Solutions — Your IT Solution Partner"}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {activeVertical
                    ? activeVertical.summary
                    : "Sales, Service & Support across 60 offerings in lead generation, digital marketing, custom software, industry IT, and infrastructure."}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(activeVertical
                    ? activeVertical.highlights
                    : ["Laptops & Computers", "CCTV Surveillance", "Networking & Servers", "Software & AMC"]
                  ).map((h) => (
                    <span
                      key={h}
                      className="rounded-lg bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-cyan-600 dark:text-cyan-300"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
