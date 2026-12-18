"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Code2, Layers, MessageCircle, Phone, Server, Target, TrendingUp } from "lucide-react";
import { companyConfig } from "@/config/company";

const icons = { target: Target, trending: TrendingUp, code: Code2, layers: Layers, server: Server };

export function HeroSection() {
  const [active, setActive] = useState<number | null>(null);
  const vertical = active === null ? null : companyConfig.verticalSummaries[active];

  return (
    <section id="home" className="sn-editorial-hero" aria-labelledby="hero-title">
      <div className="sn-hero-grid">
        <div className="sn-hero-copy">
          <p className="sn-kicker">Ankola, Karnataka · Est. {companyConfig.founded}</p>
          <h1 id="hero-title">Software, security <em>&amp; IT support.</em></h1>
          <p className="sn-hero-intro">{companyConfig.description}</p>
          <div className="sn-hero-actions">
            <Link href="/#services" className="theme-action">Explore services <ArrowDownRight size={17} aria-hidden="true" /></Link>
            <a href={`tel:${companyConfig.alternatePhone.replace(/\s+/g, "")}`} className="sn-hero-secondary">
              <Phone size={15} aria-hidden="true" /> Call us
            </a>
            <a href={companyConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="sn-hero-secondary">
              <MessageCircle size={16} aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>

        <div className="sn-hero-panel">
          <div className="sn-hero-photo">
            <Image
              src={vertical?.imagePath ?? "/images/solutions/software.jpg"}
              alt={vertical ? `${vertical.title} illustration` : "Workstation and technology illustration"}
              fill
              sizes="(max-width: 820px) 92vw, (max-width: 1200px) 44vw, 510px"
              priority={active === null}
              className="object-cover"
            />
          </div>
          <div className="sn-hero-panel-copy" aria-live="polite">
            <h2>{vertical?.title ?? "What we do"}</h2>
            <p>{vertical?.summary ?? "Websites, marketing, CCTV, networking and everyday IT support."}</p>
          </div>
          <div className="sn-capabilities" aria-label="Explore service areas">
            {companyConfig.verticalSummaries.map((item, index) => {
              const Icon = icons[item.iconName];
              return (
                <button key={item.id} type="button" aria-pressed={active === index}
                  onClick={() => setActive(active === index ? null : index)}>
                  <Icon size={15} aria-hidden="true" /> {item.shortLabel}
                </button>
              );
            })}
          </div>
          <Link href="/#solutions" className="sn-panel-link">View solutions <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
