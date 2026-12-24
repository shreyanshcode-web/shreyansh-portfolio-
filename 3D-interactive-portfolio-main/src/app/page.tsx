"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";
import AnimatedBackground from "@/components/animated-background";
import SkillsSection from "@/components/sections/skills";
import ProjectsSection from "@/components/sections/projects";
import CertificationsSection from "@/components/sections/certifications";
import CvVaultSection from "@/components/sections/cv-vault";
import ContactSection from "@/components/sections/contact";
import HeroSection from "@/components/sections/hero";

function MainPage() {
  return (
    <SmoothScroll>
      <main className={cn("bg-neutral-100 dark:bg-transparent overflow-x-clip")}>
        <div className="top-0 z-0 fixed w-full h-screen">
          <AnimatedBackground />
        </div>
        <HeroSection />
        <SkillsSection />
        <div className="relative z-[2] bg-neutral-50 dark:bg-[#050507] border-t border-border/60 shadow-[0_-24px_60px_rgba(0,0,0,0.6)]">
          <ProjectsSection />
          <CertificationsSection />
          <CvVaultSection />
          <ContactSection />
        </div>
      </main>
    </SmoothScroll>
  );
}

export default MainPage;
