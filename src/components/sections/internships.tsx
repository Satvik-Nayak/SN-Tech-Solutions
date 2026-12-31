"use client";

import React, { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { companyConfig } from "@/config/company";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

export function InternshipsSection({
  onEnquireInternship,
}: {
  onEnquireInternship: () => void;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const { internships } = companyConfig;

  return (
    <section id="internships" className="sn-section sn-section-alt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative">

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow=""
                title="Engineering internships"
                description={internships.description}
                className="mb-6"
              />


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
                  <div key={item.title} className="sn-accordion">
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold"
                    >
                      <span>{item.title}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 sn-accent transition-transform",
                          isOpen ? "rotate-180" : ""
                        )}
                      />
                    </button>
                    {isOpen ? (
                      <div className="border-t border-slate-200/70 px-5 py-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                        {item.body}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
