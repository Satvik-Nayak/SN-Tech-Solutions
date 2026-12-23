"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { companyConfig } from "@/config/company";
import { SectionHeading } from "@/components/ui/section-heading";

const VISUAL_SOLUTIONS = [
  {
    title: "Websites, software & marketing",
    image: "/images/solutions/software.jpg",
    summary:
      "Build a website or app, reach customers online and connect your business systems.",
    bullets: [
      "Websites, e-commerce, mobile apps & custom software",
      "AI automation, AI agents, CRM & API integrations",
      "SEO, AEO, GEO, Google Ads & Meta Ads growth campaigns",
    ],
  },
  {
    title: "Surveillance, Biometrics & Fire Safety",
    image: "/images/solutions/security.jpg",
    summary:
      "We survey your site, recommend suitable equipment and install cameras, access controls or fire alarm systems.",
    bullets: [
      "HD, IP, wireless & solar CCTV with remote mobile viewing",
      "Biometric, RFID & visitor management attendance systems",
      "Fire safety alarm panels, sensors & building safety",
    ],
  },
  {
    title: "Office networks & servers",
    image: "/images/solutions/networking.jpg",
    summary:
      "Plan wired and wireless networks for offices, schools, shops, hotels and clinics.",
    bullets: [
      "Structured cabling, Wi-Fi access points & firewall security",
      "Server installation, virtualization & backup planning",
      "Industry solutions for schools, clinics, hotels & offices",
    ],
  },
  {
    title: "Computers, communications & maintenance",
    image: "/images/solutions/hardware.jpg",
    summary:
      "Supply and service computers, printers, office communications and backup power. Arrange ongoing maintenance as needed.",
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
      <section id="solutions" className="sn-section sn-section-alt">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow=""
            title="IT for your workplace and business"
            
          />

          <div className="sn-solutions-grid">
            {VISUAL_SOLUTIONS.map((sol) => (
              <article key={sol.title} className="sn-solution-entry">
                <div className="relative sn-solution-photo overflow-hidden sn-image-backdrop">
                  <Image
                    src={sol.image}
                    alt={`${sol.title} illustration`}
                    fill
                    className="object-cover" sizes="(max-width: 760px) 100vw, 48vw"
                  />
                </div>

                <div className="sn-solution-content">
                  <h3 className="font-display text-2xl font-semibold">{sol.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {sol.summary}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                    {sol.bullets.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 sn-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="sn-section sn-section-base">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow=""
            title="How we work with you"
            
          />

          <div className="sn-process-list">
            {companyConfig.processSteps.map((step) => (
              <div key={step.step} className="sn-process-step">
                <span className="sn-step-number">
                  {step.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
