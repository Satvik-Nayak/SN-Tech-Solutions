"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, GraduationCap } from "lucide-react";
import { companyConfig } from "@/config/company";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function InternshipsSection({
  onEnquireInternship,
}: {
  onEnquireInternship: () => void;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const { internships } = companyConfig;

  return (
    <section id="internships" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-card relative overflow-hidden rounded-3xl p-7 sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-purple-500/15 blur-3xl" />

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow={internships.eyebrow}
                title={internships.title}
                description={internships.description}
                className="mb-6"
              />

              <div className="mb-7 flex flex-wrap gap-2">
                {internships.tracks.map((track) => (
                  <Badge key={track} variant="purple">
                    <GraduationCap className="h-3 w-3" />
                    {track}
                  </Badge>
                ))}
              </div>

              <button
                type="button"
                onClick={onEnquireInternship}
                className="inline-flex items-center gap-2 rounded-xl theme-action px-5 py-3 text-sm font-semibold shadow-lg transition hover:opacity-95"
              >
                <span>Enquire about internships</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Right Guided Details Accordion */}
            <div className="space-y-3 lg:col-span-7">
              {internships.accordions.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    className="rounded-2xl border border-slate-200/80 bg-white/70 dark:border-slate-800 dark:bg-slate-900/60"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold"
                    >
                      <span>{item.title}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-cyan-500 transition-transform",
                          isOpen ? "rotate-180" : ""
                        )}
                      />
                    </button>
                    {isOpen ? (
                      <div className="border-t border-slate-200/70 px-5 py-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                        {item.body}
                      </div>
                    ) : null}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
