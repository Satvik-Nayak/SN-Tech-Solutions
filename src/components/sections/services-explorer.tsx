"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Search,
} from "lucide-react";
import {
  companyConfig,
  type VerticalCategoryId,
} from "@/config/company";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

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
      ? companyConfig.verticalSummaries.flatMap(v => filteredServices.filter(s => s.category === v.id).slice(0, v.id === "sales" ? 1 : 2)).sort((a, b) => Number(b.category === "infrastructure") - Number(a.category === "infrastructure"))
      : filteredServices;

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: companyConfig.servicesCatalogue.length };
    for (const s of companyConfig.servicesCatalogue) {
      map[s.category] = (map[s.category] || 0) + 1;
    }
    return map;
  }, []);

  return (
    <section id="services" className="sn-section sn-section-base">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow=""
          title="Service directory"
          description="Search all 60 services or choose a category to narrow your results."
        />

        {/* Search & filter */}
        <div className="sn-directory-controls mb-6 flex flex-col gap-4">
          <div className="sn-directory-filters flex flex-wrap gap-2" role="group" aria-label="Filter by service category">
            <button
              type="button"
              aria-pressed={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              className={cn(
                "rounded-md px-3.5 py-2 text-sm font-semibold transition",
                activeCategory === "all"
                  ? "theme-action"
                  : "border border-slate-300 bg-white/70 text-slate-700 hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300"
              )}
            >
              All ({counts.all})
            </button>
            {companyConfig.verticalSummaries.map((v) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={activeCategory === v.id}
                onClick={() => setActiveCategory(v.id)}
                className={cn(
                  "rounded-md px-3.5 py-2 text-sm font-semibold transition",
                  activeCategory === v.id
                    ? "theme-action"
                    : "border border-slate-300 bg-white/70 text-slate-700 hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300"
                )}
              >
                {v.shortLabel} ({counts[v.id]})
              </button>
            ))}
          </div>

          <div className="relative w-full max-w-xl">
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

        <p aria-live="polite" className="mb-5 text-sm text-slate-500 dark:text-slate-400">
          {activeCategory === "all" && !query.trim() && !showAllInAllMode ? "Featured services · " : ""}Showing {displayedServices.length} of {filteredServices.length} services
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
              className="font-semibold sn-accent underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="sn-catalogue-grid">
            {displayedServices.map((srv) => (
              <article key={srv.id} className="sn-service-entry flex flex-col">
                <p className="sn-service-category">
                  {srv.categoryLabel}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold">{srv.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {srv.description}
                </p>

                <details className="group mt-3 border-t border-slate-200/70 py-2.5 dark:border-slate-800">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                    <span>What&apos;s included</span>
                    <ChevronDown className="h-3.5 w-3.5 sn-accent transition-transform group-open:rotate-180" />
                  </summary>
                  <ul className="mt-2.5 space-y-1.5 border-t border-slate-200/70 pt-2.5 dark:border-slate-800">
                    {srv.included.map((inc) => (
                      <li
                        key={inc}
                        className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                      >
                        <Check className="mt-0.5 h-3 w-3 shrink-0 sn-accent" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </details>

                <div className="mt-auto pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectServiceQuote(srv.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold sn-accent transition hover:underline "
                  >
                    <span>Request a quote</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {activeCategory === "all" && !query.trim() && filteredServices.length > 9 ? (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAllInAllMode((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border sn-accent-border sn-accent-surface px-6 py-3 text-sm font-semibold sn-accent transition sn-accent-surface "
            >
              {showAllInAllMode
                ? "Show featured services (9)"
                : `Browse all ${filteredServices.length} services`}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
