"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { FileText, Play } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLeetcode, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";
import projects from "@/data/projects";
import { CERTIFICATIONS } from "@/data/certifications";

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <section id="hero" className={cn("relative w-full min-h-screen flex flex-col justify-center")}>
      <div className="grid md:grid-cols-2 max-w-7xl mx-auto w-full px-4 md:px-10">
        <div
          className={cn(
            "min-h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-center items-start",
            "pt-24 pb-16"
          )}
        >
          {!isLoading && (
            <>
              <BlurIn delay={0.3}>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/30 bg-red-500/10 text-red-500 dark:text-red-400 text-xs font-mono mb-4">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  B.Tech CSE · Expected 2028 · Open to 2027 Internships
                </div>
              </BlurIn>

              <BlurIn delay={0.5}>
                <p className="font-mono text-sm md:text-base text-neutral-500 dark:text-neutral-400 mb-1">
                  Hi, I am
                </p>
              </BlurIn>

              <BlurIn delay={0.7}>
                <Tooltip delayDuration={300}>
                  <TooltipTrigger asChild>
                    <h1
                      className={cn(
                        "text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.95] text-left cursor-default",
                        "font-display text-neutral-900 dark:text-white tracking-tight"
                      )}
                    >
                      {config.author.split(" ")[0]}
                      <br />
                      <span className="portfolio-gradient-text">
                        {config.author.split(" ")[1]}
                      </span>
                    </h1>
                  </TooltipTrigger>
                  <TooltipContent
                    side="top"
                    className="dark:bg-white dark:text-black font-mono text-xs"
                  >
                    Try pressing keys on the 3D keyboard below ↓
                  </TooltipContent>
                </Tooltip>
              </BlurIn>

              <BlurIn delay={0.9}>
                <p className="mt-4 font-sans font-medium text-base md:text-lg text-neutral-600 dark:text-neutral-300 max-w-xl leading-relaxed">
                  AI/ML Engineer · Agentic AI Developer · Full-Stack Builder.
                  Shipping autonomous LLM harnesses, graph-memory engines, and
                  production web systems.
                </p>
              </BlurIn>

              {/* Stats KPI Strip */}
              <BlurIn delay={1.05}>
                <div className="mt-6 grid grid-cols-3 gap-3 w-full max-w-md">
                  <div className="portfolio-glass rounded-xl px-3.5 py-2.5">
                    <p className="text-xl md:text-2xl font-display text-neutral-900 dark:text-white">
                      {projects.length}
                    </p>
                    <p className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
                      Projects
                    </p>
                  </div>
                  <div className="portfolio-glass rounded-xl px-3.5 py-2.5">
                    <p className="text-xl md:text-2xl font-display text-neutral-900 dark:text-white">
                      {CERTIFICATIONS.length}
                    </p>
                    <p className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
                      Certs
                    </p>
                  </div>
                  <div className="portfolio-glass rounded-xl px-3.5 py-2.5">
                    <p className="text-xl md:text-2xl font-display text-red-500">
                      Top 27
                    </p>
                    <p className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
                      FlutterFlow
                    </p>
                  </div>
                </div>
              </BlurIn>

              {/* CTAs */}
              <div className="mt-7 flex flex-col gap-3 w-full max-w-md">
                <div className="flex flex-wrap gap-3">
                  <Link href={config.resumeUrl} target="_blank" className="flex-1 min-w-[140px]">
                    <BoxReveal delay={1.2} width="100%">
                      <Button className="flex items-center gap-2 w-full bg-red-600 hover:bg-red-700 text-white font-sans font-semibold">
                        <FileText size={16} />
                        Download CV
                      </Button>
                    </BoxReveal>
                  </Link>
                  <Link href="/sandbox" className="flex-1 min-w-[140px]">
                    <BoxReveal delay={1.3} width="100%">
                      <Button
                        variant="outline"
                        className="flex items-center gap-2 w-full portfolio-glass font-sans font-semibold hover:border-red-500/60"
                      >
                        <Play size={15} className="text-red-500" />
                        Open Sandbox
                      </Button>
                    </BoxReveal>
                  </Link>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Link href="#contact">
                    <Button variant="outline" size="sm" className="portfolio-glass font-sans">
                      Hire Me
                    </Button>
                  </Link>
                  <Link href={config.social.github} target="_blank" aria-label="GitHub">
                    <Button variant="outline" size="sm" className="portfolio-glass px-3">
                      <SiGithub size={16} />
                    </Button>
                  </Link>
                  <Link href={config.social.linkedin} target="_blank" aria-label="LinkedIn">
                    <Button variant="outline" size="sm" className="portfolio-glass px-3">
                      <SiLinkedin size={16} />
                    </Button>
                  </Link>
                  <Link href={config.social.leetcode} target="_blank" aria-label="LeetCode">
                    <Button variant="outline" size="sm" className="portfolio-glass px-3">
                      <SiLeetcode size={16} />
                    </Button>
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
        <div className="hidden md:block col-span-1" />
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[2]">
        <ScrollDownIcon />
      </div>
    </section>
  );
};

export default HeroSection;
