"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Code2, Layers, MessageCircle, Phone, Server, Target, TrendingUp } from "lucide-react";
import { companyConfig } from "@/config/company";
import { CinematicStage, MaskedWords } from "@/components/ui/cinematic-stage";

const icons = { target: Target, trending: TrendingUp, code: Code2, layers: Layers, server: Server };
const images = ["/images/solutions/software.jpg", "/images/solutions/security.jpg", "/images/solutions/hardware.jpg"];
const scenes = ["Software development", "Security & CCTV", "Hardware & IT support"];

export function HeroSection() {
  const [active, setActive] = useState<number | null>(null);
  const vertical = active === null ? null : companyConfig.verticalSummaries[active];

  return (
    <section id="home" aria-labelledby="hero-title">
      <CinematicStage images={images} sceneNames={scenes} variant="company">
        <p className="cine-eyebrow"><span className="cine-live-dot" />Ankola, Karnataka · Est. {companyConfig.founded}</p>
        <div className="cine-visual">
          <h1 id="hero-title" className="cine-heading" aria-label="Software, security and IT support" data-sequence-title>
            <MaskedWords text="Software," />
            <MaskedWords text="security &" />
            <MaskedWords text="IT support." />
          </h1>
          <div className="cine-company-art" data-sequence-parallax aria-hidden="true">
            {images.map((src, i) => (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img key={src} src={src} alt="" width="1344" height="756" fetchPriority={i === 0 ? "high" : "low"}
                className={`cine-company-subject cine-subject-${["software", "security", "hardware"][i]}`} data-sequence-subject />
            ))}
          </div>
        </div>
        <div className="cine-bottom">
          <div>
            <p className="cine-role">{companyConfig.name}</p>
            <p className="cine-description">{companyConfig.description}</p>
          </div>
          <div className="cine-actions">
            <Link href="/#services" className="cine-action cine-action--primary" data-magnetic><span data-magnetic-inner>Explore services <ArrowDownRight size={17} /></span></Link>
            <a href={`tel:${companyConfig.alternatePhone.replace(/\s+/g, "")}`} className="cine-action" data-magnetic><span data-magnetic-inner><Phone size={15} /> Call us</span></a>
            <a href={companyConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="cine-action" data-magnetic><span data-magnetic-inner><MessageCircle size={16} /> WhatsApp</span></a>
          </div>
        </div>
      </CinematicStage>

      {/* Existing interactive service explorer remains immediately below the hero. */}
      <div className="cine-service-strip">
        <div className="sn-capabilities" aria-label="Explore service areas">
          {companyConfig.verticalSummaries.map((item, index) => {
            const Icon = icons[item.iconName];
            return (
              <button key={item.id} type="button" aria-pressed={active === index} onClick={() => setActive(active === index ? null : index)}>
                <Icon size={15} aria-hidden="true" /> {item.shortLabel}
              </button>
            );
          })}
        </div>
        <div className="cine-service-info" aria-live="polite">
          <div className="sn-hero-photo">
            <Image src={vertical?.imagePath ?? "/images/solutions/software.jpg"} alt={vertical ? `${vertical.title} illustration` : "Technology illustration"} fill sizes="140px" className="object-cover" />
          </div>
          <div>
            <h2>{vertical?.title ?? "What we do"}</h2>
            <p>{vertical?.summary ?? "Websites, marketing, CCTV, networking and everyday IT support."}</p>
            <Link href="/#solutions" className="sn-panel-link">View solutions <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
