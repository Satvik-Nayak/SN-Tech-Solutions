"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, MessageCircle, Phone } from "lucide-react";
import { companyConfig } from "@/config/company";

export function HeroSection() {
  const [active, setActive] = useState(4);
  const vertical = companyConfig.verticalSummaries[active];
  return (
    <section id="home" className="sn-editorial-hero" aria-labelledby="hero-title">
      <div className="sn-hero-grid">
        <div className="sn-hero-copy">
          <p className="sn-kicker">Ankola, Karnataka · Since {companyConfig.founded}</p>
          <h1 id="hero-title">Software, security and <em>business IT.</em></h1>
          <p className="sn-hero-intro">{companyConfig.description}</p>
          <div className="sn-hero-actions">
            <Link href="/#contact" className="theme-action">Request a quote <ArrowRight size={18} aria-hidden="true" /></Link>
            <a href={companyConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="sn-hero-secondary"><MessageCircle size={17} aria-hidden="true" /> WhatsApp</a>
          </div>
          <p className="sn-hero-phone"><Phone size={15} aria-hidden="true" /> <a href={`tel:${companyConfig.alternatePhone.replace(/\s+/g, "")}`}>{companyConfig.alternatePhone}</a></p>
        </div>
        <div className="sn-hero-panel">
          <h2>Explore our services</h2>
          <div className="sn-capabilities" role="group" aria-label="Explore service areas">
            {[4, 2, 1, 0, 3].map(index => {
              const item = companyConfig.verticalSummaries[index];
              return <button key={item.id} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>{item.title}<ChevronRight size={17} aria-hidden="true" /></button>;
            })}
          </div>
          <div className="sn-hero-panel-copy" aria-live="polite">
            <p>{vertical.summary}</p>
            <ul>{vertical.highlights.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
          <Link href="/#services" className="sn-panel-link">Browse all services <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
