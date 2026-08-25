"use client";

import React, { useState } from "react";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { Navbar } from "@/components/ui/Navbar";
import { HeroSection } from "@/components/sections/Hero";
import { AboutSection } from "@/components/sections/About";
import { SkillsSection } from "@/components/sections/Skills";
import { FeaturedQASection } from "@/components/sections/FeaturedQA";
import { FullStackProjectsSection } from "@/components/sections/FullStackProjects";
import { TimelineSection } from "@/components/sections/Timeline";
import { BentoGridSection } from "@/components/sections/BentoGrid";
import { ContactSection } from "@/components/sections/Contact";
import { FooterSection } from "@/components/sections/Footer";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <main className="relative min-h-screen bg-[#050816] text-[#F8FAFC]">
      {/* Bootloader Loading Screen */}
      <LoadingScreen onComplete={() => setIsLoading(false)} />

      {!isLoading && (
        <>
          {/* Top Floating Glass Navigation Bar */}
          <Navbar />

          {/* 1. Hero Section (100vh) */}
          <HeroSection />

          {/* 2. About Me */}
          <AboutSection />

          {/* 3. Technical Skills */}
          <SkillsSection />

          {/* 4. Featured QA Projects (MOST IMPORTANT) */}
          <FeaturedQASection />

          {/* 5. Full Stack Projects */}
          <FullStackProjectsSection />

          {/* 6. Experience Timeline */}
          <TimelineSection />

          {/* 7. What I Love Building (Bento Grid) */}
          <BentoGridSection />

          {/* 8. Contact Section */}
          <ContactSection />

          {/* 9. Minimal Footer */}
          <FooterSection />
        </>
      )}
    </main>
  );
}
