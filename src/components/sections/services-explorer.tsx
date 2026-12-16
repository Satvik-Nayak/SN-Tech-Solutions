"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Code2,
  Layers,
  Search,
  Server,
  Target,
  TrendingUp,
} from "lucide-react";
import {
  companyConfig,
  type VerticalCategoryId,
} from "@/config/company";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const ICONS = {
  target: Target,
  trending: TrendingUp,
  code: Code2,
  layers: Layers,
  server: Server,
};

export function ServicesExplorerSection({
  onSelectServiceQuote,
}: {
  onSelectServiceQuote: (serviceTitle: string) => void;
}) {
  const [activeCategory, setActiveCategory] = useState<"all" | VerticalCategoryId>("all");
  const [query, setQuery] = useState("");
  const [showAllInAllMode, setShowAllInAllMode] = useState(false);

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return companyConfig.servicesCatalogue.filter((item) => {
      const catMatch = activeCategory === "all" || item.category === activeCategory;
      const textMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.included.some((inc) => inc.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [activeCategory, query]);

  const displayedServices =
    activeCategory === "all" && !query.trim() && !showAllInAllMode
      ? filteredServices.slice(0, 9)
      : filteredServices;

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: companyConfig.servicesCatalogue.length };
    for (const s of companyConfig.servicesCatalogue) {
      map[s.category] = (map[s.category] || 0) + 1;
    }
    return map;
  }, []);

  return (
    <section id="services" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 / What We Do"
          title="Complete Service Catalogue (60 Offerings)"
          description="Promote your business online, generate B2B leads, build custom software & AI agents, or set up CCTV, networking, and IT support."
        />

        {/* 5 Core Divisions Overview Cards */}
        <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {companyConfig.verticalSummaries.map((v) => {
            const Icon = ICONS[v.iconName];
            const active = activeCategory === v.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  setActiveCategory(v.id);
                  setShowAllInAllMode(true);
                }}
                className={cn(
                  "glass-card flex flex-col items-start rounded-2xl p-5 text-left transition hover:-translate-y-1",
                  active
                    ? "border-cyan-500 ring-1 ring-cyan-500/40"
                    : "hover:border-cyan-500/40"
                )}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 text-cyan-500">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 font-display text-sm font-bold">{v.title}</h3>
                <p className="mt-1 font-mono text-[11px] text-cyan-600 dark:text-cyan-400">
                  {counts[v.id]} services
                </p>
              </button>
            );
          })}
        </div>

        {/* Search & Filter Controls */}
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by service category">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={cn(
                "rounded-full px-3.5 py-2 text-xs font-semibold transition",
                activeCategory === "all"
                  ? "theme-action shadow"
                  : "border border-slate-300 bg-white/70 text-slate-700 hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300"
              )}
            >
              All ({counts.all})
            </button>
            {companyConfig.verticalSummaries.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setActiveCategory(v.id)}
                className={cn(
                  "rounded-full px-3.5 py-2 text-xs font-semibold transition",
                  activeCategory === v.id
                    ? "theme-action shadow"
                    : "border border-slate-300 bg-white/70 text-slate-700 hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300"
                )}
              >
                {v.shortLabel} ({counts[v.id]})
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try SEO, CRM, AI, CCTV, or ERP..."
              aria-label="Search services"
              className="w-full rounded-xl border border-slate-300 bg-white/80 py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100"
            />
          </div>
        </div>

        <p className="mb-5 font-mono text-xs text-slate-500 dark:text-slate-400">
          Showing {displayedServices.length} of {filteredServices.length} matching services
        </p>

        {displayedServices.length === 0 ? (
          <div className="glass-card rounded-2xl p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            No services match your search.{" "}
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("all");
              }}
              className="font-semibold text-cyan-500 underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {displayedServices.map((srv, idx) => (
              <motion.article
                key={srv.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: (idx % 6) * 0.03 }}
                className="glass-card flex flex-col rounded-2xl p-6 transition hover:-translate-y-1 hover:border-cyan-500/40"
              >
                <Badge variant="cyan" className="w-fit text-[10px]">
                  {srv.categoryLabel}
                </Badge>
                <h3 className="mt-3 font-display text-lg font-bold">{srv.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {srv.description}
                </p>

                <details className="group mt-4 rounded-xl border border-slate-200/70 bg-white/60 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900/50">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                    <span>What&apos;s included</span>
                    <ChevronDown className="h-3.5 w-3.5 text-cyan-500 transition-transform group-open:rotate-180" />
                  </summary>
                  <ul className="mt-2.5 space-y-1.5 border-t border-slate-200/70 pt-2.5 dark:border-slate-800">
                    {srv.included.map((inc) => (
                      <li
                        key={inc}
                        className="flex items-start gap-2 text-[11px] text-slate-600 dark:text-slate-400"
                      >
                        <Check className="mt-0.5 h-3 w-3 shrink-0 text-cyan-500" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </details>

                <div className="mt-auto pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectServiceQuote(srv.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-600 transition hover:underline dark:text-cyan-400"
                  >
                    <span>Enquire about this service</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {activeCategory === "all" && !query.trim() && filteredServices.length > 9 ? (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAllInAllMode((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-6 py-3 text-sm font-semibold text-cyan-600 transition hover:bg-cyan-500/20 dark:text-cyan-300"
            >
              {showAllInAllMode
                ? "Show compact preview (9 services)"
                : `Browse all ${filteredServices.length} services`}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
