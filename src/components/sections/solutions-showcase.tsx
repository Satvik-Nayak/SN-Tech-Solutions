"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { companyConfig } from "@/config/company";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";

const VISUAL_SOLUTIONS = [
  {
    badge: "Software, AI & Marketing",
    title: "Digital Growth, Custom Software & AI Automation",
    image: "/images/solutions/software.jpg",
    summary:
      "Combining B2B lead generation, SEO/AEO/GEO marketing, custom web & mobile apps, CRM/ERP workflows, and AI agents under one roof.",
    bullets: [
      "Websites, e-commerce, mobile apps & custom software",
      "AI automation, AI agents, CRM & API integrations",
      "SEO, AEO, GEO, Google Ads & Meta Ads growth campaigns",
    ],
  },
  {
    badge: "CCTV & Access Control",
    title: "Surveillance, Biometrics & Fire Safety",
    image: "/images/solutions/security.jpg",
    summary:
      "End-to-end site surveys, HD/IP/wireless/solar CCTV installations, biometric attendance, access control, video door phones, and fire alarms.",
    bullets: [
      "HD, IP, wireless & solar CCTV with remote mobile viewing",
      "Biometric, RFID & visitor management attendance systems",
      "Fire safety alarm panels, sensors & building safety",
    ],
  },
  {
    badge: "Networking & Servers",
    title: "Enterprise IT Infrastructure & Industry Rollouts",
    image: "/images/solutions/networking.jpg",
    summary:
      "Tailored networks, racks, routers, switches, firewalls, servers, and industry IT stacks for education, healthcare, retail, and offices.",
    bullets: [
      "Structured cabling, Wi-Fi access points & firewall security",
      "Server installation, virtualization & backup planning",
      "Industry solutions for schools, clinics, hotels & offices",
    ],
  },
  {
    badge: "Hardware, Power & AMC",
    title: "Workstations, Communication, Power Backup & AMC",
    image: "/images/solutions/hardware.jpg",
    summary:
      "Reliable desktops, laptops, printers, EPABX intercoms, public address systems, UPS/inverter backup, and Annual Maintenance Contracts.",
    bullets: [
      "Computers, laptops, upgrades & printer peripheral support",
      "EPABX telephony, intercoms & conference room A/V",
      "UPS/power backup sizing & scheduled preventive AMC",
    ],
  },
];

export function SolutionsShowcaseSection() {
  return (
    <>
      <section id="solutions" className="relative py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="02 / Visual Capabilities"
            title="Integrated Digital & Physical Infrastructure"
            description="From search visibility and custom AI software to campus networking, CCTV surveillance, and hardware support."
          />

          <div className="grid gap-7 lg:grid-cols-2">
            {VISUAL_SOLUTIONS.map((sol, idx) => (
              <motion.article
                key={sol.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="glass-card group overflow-hidden rounded-3xl transition hover:-translate-y-1 hover:border-cyan-500/40"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#05070e]">
                  <Image
                    src={sol.image}
                    alt={sol.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute left-4 top-4">
                    <Badge variant="cyan" className="backdrop-blur-md">
                      {sol.badge}
                    </Badge>
                  </div>
                </div>

                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-bold">{sol.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {sol.summary}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                    {sol.bullets.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="relative py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="03 / How We Work"
            title="Guided by Real Workflows, Not Assumptions"
            description="Every solution starts with who uses the system, what is already in place, and where work slows down."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {companyConfig.processSteps.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="glass-card rounded-2xl p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 font-mono text-sm font-bold text-cyan-500 ring-1 ring-cyan-500/30">
                  {step.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
