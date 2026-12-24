"use client";

import React from "react";
import { Download, ExternalLink, FileText, Sparkles } from "lucide-react";
import { MASTER_RESUME } from "@/data/resumes";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

export default function CvVaultSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  return (
    <section
      id="resume"
      className={cn(
        "relative z-[2] max-w-6xl mx-auto px-4 md:px-8",
        standalone ? "pt-28 pb-20" : "py-24"
      )}
    >
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/30 bg-red-500/10 text-red-500 dark:text-red-400 text-xs font-mono uppercase tracking-widest mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          {MASTER_RESUME.pages}
        </div>
        <h2
          className={cn(
            "bg-clip-text font-bold text-transparent text-4xl md:text-6xl",
            "bg-gradient-to-b from-black/90 to-black/50",
            "dark:bg-gradient-to-b dark:from-white dark:to-white/40"
          )}
        >
          Curriculum Vitae
        </h2>
        <p className="mt-3 text-sm md:text-base text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto font-sans">
          {MASTER_RESUME.description}
        </p>
      </div>

      <div className="portfolio-glass rounded-2xl overflow-hidden border border-border shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 border-b border-border bg-neutral-100/70 dark:bg-neutral-900/70">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-red-600/15 border border-red-500/30 flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5 text-red-500" />
            </div>
            <div className="min-w-0">
              <p className="text-sm md:text-base font-bold font-sans text-neutral-900 dark:text-neutral-100 truncate">
                {MASTER_RESUME.title}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {MASTER_RESUME.stats.map((s) => (
                  <span
                    key={s}
                    className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-neutral-200/70 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={MASTER_RESUME.file}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                <ExternalLink className="w-3.5 h-3.5" />
                Open Fullscreen
              </Button>
            </a>
            <a href={MASTER_RESUME.file} download>
              <Button
                size="sm"
                className="gap-1.5 text-xs bg-red-600 hover:bg-red-700 text-white"
              >
                <Download className="w-3.5 h-3.5" />
                Download CV
              </Button>
            </a>
          </div>
        </div>

        <div className="w-full h-[580px] md:h-[760px] bg-neutral-950">
          <iframe
            src={`${MASTER_RESUME.file}#view=FitH`}
            title={MASTER_RESUME.title}
            className="w-full h-full border-0"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
