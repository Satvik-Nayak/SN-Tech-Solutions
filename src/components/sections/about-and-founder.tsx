"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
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
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function AboutAndFounderSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <section id="about" className="relative py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="04 / About SN Tech Solutions"
            title="Technology support from Ankola."
            description="Working with businesses, educational institutions, and individuals across Uttara Kannada and India."
          />

          <div className="glass-card space-y-8 rounded-3xl p-7 sm:p-10">
            {/* Official Wide Banner (object-contain prevents any edge cropping) */}
            <div className="relative aspect-[2/1] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-[#040d1e] shadow-xl dark:border-slate-700/80">
              <Image
                src={companyConfig.bannerPath}
                alt="SN Tech Solutions — Your IT Solution Partner banner"
                fill
                className="object-contain"
              />
            </div>

            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="mx-auto max-w-[230px] overflow-hidden rounded-full border-2 border-cyan-500/40 bg-white p-1.5 shadow-xl">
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
              <div className="mb-4 flex flex-wrap gap-2">
                <Badge variant="cyan">Founded {companyConfig.founded}</Badge>
                <Badge variant="purple">{companyConfig.businessType}</Badge>
                <Badge variant="outline">{companyConfig.industry}</Badge>
              </div>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">
                {companyConfig.name}
              </h3>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {companyConfig.aboutParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
                <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                  <MapPin className="h-4 w-4 shrink-0 text-cyan-500" />
                  <span>{companyConfig.headquarters}</span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                  <Building2 className="h-4 w-4 shrink-0 text-cyan-500" />
                  <span>Service Coverage: {companyConfig.serviceCoverage}</span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                  <Mail className="h-4 w-4 shrink-0 text-cyan-500" />
                  <a href={`mailto:${companyConfig.email}`} className="hover:text-cyan-500">
                    {companyConfig.email}
                  </a>
                </div>
                <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                  <Phone className="h-4 w-4 shrink-0 text-cyan-500" />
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

      <section id="founder" className="relative py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="05 / Leadership"
            title="Meet the Founder & CEO"
            description="Combining Computer Science Engineering depth with hands-on infrastructure and client delivery."
          />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-card grid items-center gap-8 rounded-3xl p-7 sm:p-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <div className="animate-gradient-x relative mx-auto max-w-[280px] rounded-3xl theme-gradient bg-[length:200%_200%] p-[2px] shadow-2xl">
                <div className="relative aspect-square overflow-hidden rounded-[22px] bg-[#070b18]">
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
              <Badge variant="cyan">{companyConfig.founder.role}</Badge>
              <h3 className="mt-3 font-display text-3xl font-bold">
                {companyConfig.founder.name}
              </h3>
              <p className="mt-1 font-mono text-xs text-cyan-600 dark:text-cyan-400">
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
                  <Linkedin className="h-4 w-4 text-cyan-500" />
                  LinkedIn
                </a>
                <a
                  href={companyConfig.founder.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold transition hover:border-cyan-500 dark:border-slate-700"
                >
                  <Github className="h-4 w-4 text-cyan-500" />
                  GitHub
                </a>
                <a
                  href={companyConfig.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold transition hover:border-cyan-500 dark:border-slate-700"
                >
                  <Globe className="h-4 w-4 text-cyan-500" />
                  sntechsolutions.in
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="faq" className="relative py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="06 / FAQ"
            title="Frequently Asked Questions"
            align="center"
          />

          <div className="space-y-3">
            {companyConfig.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="glass-card overflow-hidden rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-display text-base font-bold"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 text-cyan-500 transition-transform",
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
