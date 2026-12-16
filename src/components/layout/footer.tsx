import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { companyConfig } from "@/config/company";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-[rgb(var(--surface))] dark:border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="relative h-11 w-11 overflow-hidden rounded-full ring-2 ring-cyan-400/60">
                <Image
                  src={companyConfig.emblemPath}
                  alt="SN Tech Solutions logo"
                  fill
                  className="object-cover"
                />
              </span>
              <div>
                <p className="font-display text-lg font-bold">{companyConfig.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {companyConfig.businessType} · Est. {companyConfig.founded}
                </p>
              </div>
            </div>
            <p className="mt-4 font-mono text-xs text-cyan-600 dark:text-cyan-400">
              &ldquo;{companyConfig.tagline}&rdquo;
            </p>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Founder &amp; CEO:{" "}
              <a
                href={companyConfig.founder.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-cyan-600 hover:underline dark:text-cyan-400"
              >
                {companyConfig.founder.name}
              </a>
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Solutions &amp; Links
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-600 dark:text-slate-300">
              <li><Link href="/#services" className="hover:text-cyan-500">All Services</Link></li>
              <li><Link href="/#solutions" className="hover:text-cyan-500">Verticals</Link></li>
              <li><Link href="/#internships" className="hover:text-cyan-500">Internships</Link></li>
              <li><Link href="/#about" className="hover:text-cyan-500">About Company</Link></li>
              <li><Link href="/#founder" className="hover:text-cyan-500">Leadership</Link></li>
              <li>
                <a
                  href={companyConfig.founder.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-500"
                >
                  Founder Portfolio
                </a>
              </li>
              <li><Link href="/#faq" className="hover:text-cyan-500">FAQ</Link></li>
              <li><Link href="/#contact" className="hover:text-cyan-500">Request Quote</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Headquarters &amp; Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
                <span>{companyConfig.headquarters}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-cyan-500" />
                <a href={`mailto:${companyConfig.email}`} className="hover:text-cyan-500">
                  {companyConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-cyan-500" />
                <span>
                  {companyConfig.phone} / {companyConfig.alternatePhone}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="h-4 w-4 shrink-0 text-cyan-500" />
                <a
                  href={companyConfig.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-500"
                >
                  www.sntechsolutions.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800/80 dark:text-slate-400">
          <p>&copy; {year} {companyConfig.name}. All Rights Reserved.</p>
          <p>Founded by {companyConfig.founder.name} · Serving India</p>
        </div>
      </div>
    </footer>
  );
}
