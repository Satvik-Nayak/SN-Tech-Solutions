"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Building2,
  ChevronDown,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { companyConfig } from "@/config/company";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

export function AboutAndFounderSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <section id="about" className="sn-section sn-section-base">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow=""
            title="About SN Tech Solutions"
          />

          <div className="sn-about-layout space-y-8">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="mx-auto max-w-[230px] overflow-hidden rounded-full bg-white p-1.5">
                  <div className="relative aspect-square overflow-hidden rounded-full">
                    <Image
                      src={companyConfig.emblemPath}
                      alt="SN Tech Solutions official logo"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8">
              <p className="mb-4 text-sm sn-accent">{companyConfig.businessType} · Est. {companyConfig.founded}</p>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {companyConfig.aboutParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
                <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                  <MapPin className="h-4 w-4 shrink-0 sn-accent" />
                  <span>{companyConfig.headquarters}</span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                  <Building2 className="h-4 w-4 shrink-0 sn-accent" />
                  <span>Service Coverage: {companyConfig.serviceCoverage}</span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                  <Mail className="h-4 w-4 shrink-0 sn-accent" />
                  <a href={`mailto:${companyConfig.email}`} className="sn-accent-hover">
                    {companyConfig.email}
                  </a>
                </div>
                <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                  <Phone className="h-4 w-4 shrink-0 sn-accent" />
                  <span>
                    {companyConfig.phone} / {companyConfig.alternatePhone}
                  </span>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>

      <section id="founder" className="sn-section sn-section-alt">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow=""
            title="Founder"
          />

          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="relative mx-auto max-w-[280px] rounded-3xl sn-secondary-border border p-[2px]">
                <div className="relative aspect-square overflow-hidden rounded-[22px] sn-image-backdrop">
                  <Image
                    src={companyConfig.founder.imagePath}
                    alt={`${companyConfig.founder.name} — Founder & CEO of SN Tech Solutions`}
                    fill
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="sn-accent text-sm">{companyConfig.founder.role}</p>
              <h3 className="mt-3 font-display text-3xl font-bold">
                {companyConfig.founder.name}
              </h3>
              <p className="mt-1 font-mono text-xs sn-accent ">
                {companyConfig.founder.title}
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {companyConfig.founder.bio}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={companyConfig.founder.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl theme-action px-4 py-2 text-xs font-semibold shadow-md transition hover:opacity-95"
                >
                  <ExternalLink className="h-4 w-4" />
                  Founder Portfolio
                </a>
                <a
                  href={companyConfig.founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold transition hover:border-cyan-500 dark:border-slate-700"
                >
                  <Linkedin className="h-4 w-4 sn-accent" />
                  LinkedIn
                </a>
                <a
                  href={companyConfig.founder.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold transition hover:border-cyan-500 dark:border-slate-700"
                >
                  <Github className="h-4 w-4 sn-accent" />
                  GitHub
                </a>
                <a
                  href={companyConfig.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold transition hover:border-cyan-500 dark:border-slate-700"
                >
                  <Globe className="h-4 w-4 sn-accent" />
                  sntechsolutions.in
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="sn-section sn-section-base">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow=""
            title="Frequently Asked Questions"
            align="center"
          />

          <div className="space-y-3">
            {companyConfig.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="sn-accordion overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-display text-base font-bold"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 sn-accent transition-transform",
                        isOpen ? "rotate-180" : ""
                      )}
                    />
                  </button>
                  {isOpen ? (
                    <div className="border-t border-slate-200/70 px-6 py-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                      {faq.answer}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
