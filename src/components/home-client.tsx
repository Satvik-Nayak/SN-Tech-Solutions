"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero";
import { ServicesExplorerSection } from "@/components/sections/services-explorer";
import { SolutionsShowcaseSection } from "@/components/sections/solutions-showcase";
import { InternshipsSection } from "@/components/sections/internships";
import { AboutAndFounderSection } from "@/components/sections/about-and-founder";
import { ContactQuoteSection } from "@/components/sections/contact-quote";
import {
  BackToTop,
  CursorGlow,
  Preloader,
  ScrollProgress,
} from "@/components/ui/motion-effects";

export function HomeClient() {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const jumpToEnquiry = (topic: string) => {
    setSelectedTopic(topic);
    const el = document.getElementById("contact");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Preloader />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesExplorerSection onSelectServiceQuote={jumpToEnquiry} />
        <SolutionsShowcaseSection />
        <InternshipsSection onEnquireInternship={() => jumpToEnquiry("Internship enquiry")} />
        <AboutAndFounderSection />
        <ContactQuoteSection preselectedTopic={selectedTopic} />
      </main>
      <BackToTop />
      <Footer />
    </>
  );
}
