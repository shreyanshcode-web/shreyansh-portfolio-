"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Box,
  ExternalLink,
  Play,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import projects, {
  PROJECT_CATEGORIES,
  Project,
  ProjectCategory,
} from "@/data/projects";
import { cn } from "@/lib/utils";
import { GitHubLogo, VercelLogo } from "../icons/brand-icons";
import { ProjectSandboxDialog, SandboxTab } from "../project-sandbox";
import { Button } from "../ui/button";
import Link from "next/link";

export default function ProjectsSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [query, setQuery] = useState("");
  const [sandboxProject, setSandboxProject] = useState<Project | null>(null);
  const [sandboxTab, setSandboxTab] = useState<SandboxTab | undefined>(undefined);

  const openSandbox = (project: Project, tab?: SandboxTab) => {
    setSandboxTab(tab);
    setSandboxProject(project);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const catOk = category === "All" || p.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  return (
    <section
      id="projects"
      className={cn(
        "relative z-[2] max-w-7xl mx-auto px-4 md:px-8",
        standalone ? "pt-28 pb-20" : "py-24"
      )}
    >
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/30 bg-red-500/10 text-red-500 dark:text-red-400 text-xs font-mono uppercase tracking-widest mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          {projects.length} Shipped Projects · Live Interactive Sandbox
        </div>
        <h2
          className={cn(
            "bg-clip-text font-bold text-transparent text-4xl md:text-6xl",
            "bg-gradient-to-b from-black/90 to-black/50",
            "dark:bg-gradient-to-b dark:from-white dark:to-white/40"
          )}
        >
          Projects &amp; Sandbox
        </h2>
        <p className="mt-3 text-sm md:text-base text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto font-sans">
          Every project below includes a real live screenshot, verified stack
          details, Vercel &amp; GitHub links, and an interactive{" "}
          <Link
            href="/sandbox"
            className="text-red-500 dark:text-red-400 underline underline-offset-4"
          >
            in-portfolio sandbox
          </Link>
          .
        </p>
      </div>

      {/* Controls: Category Pills + Search */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
          {PROJECT_CATEGORIES.map((cat) => {
            const count =
              cat === "All"
                ? projects.length
                : projects.filter((p) => p.category === cat).length;
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-mono transition-all border",
                  active
                    ? "bg-red-600 text-white border-red-500 shadow-md shadow-red-500/20"
                    : "portfolio-glass text-neutral-700 dark:text-neutral-300 hover:border-red-500/50"
                )}
              >
                {cat}{" "}
                <span className={active ? "text-red-100" : "text-neutral-400"}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or stack…"
            aria-label="Search projects or tech stack"
            className="w-full pl-9 pr-3 py-2 rounded-full text-xs font-sans bg-white/80 dark:bg-neutral-900/80 border border-border focus:outline-none focus:border-red-500 transition-colors"
          />
        </div>
      </div>

      {/* Project Grid */}
      {filtered.length === 0 ? (
        <div className="portfolio-glass rounded-2xl p-12 text-center text-neutral-500 font-sans">
          No projects match “{query}”. Try clearing the search or choosing “All”.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.25, delay: Math.min(idx * 0.025, 0.18) }}
              className="group portfolio-glass rounded-2xl overflow-hidden flex flex-col hover:border-red-500/50 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Screenshot Stage */}
                <button
                type="button"
                onClick={() => openSandbox(project, "live")}
                className="relative w-full aspect-[16/10] overflow-hidden bg-neutral-950 border-b border-border/80 text-left"
                aria-label={`Open ${project.title} in interactive sandbox`}
              >
                <img
                  src={project.src}
                  alt={`${project.title} live preview`}
                  width={640}
                  height={400}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                {/* Top Badges */}
                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/75 text-neutral-100 border border-white/15 backdrop-blur-sm">
                    {project.category}
                  </span>
                  {project.badge && (
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full border backdrop-blur-sm",
                        project.badge === "Collaborator"
                          ? "bg-sky-500/20 text-sky-200 border-sky-400/40"
                          : project.badge === "Featured"
                          ? "bg-red-600/80 text-white border-red-400/40"
                          : "bg-amber-500/20 text-amber-200 border-amber-400/40"
                      )}
                    >
                      {project.badge === "Collaborator" && (
                        <Users className="w-2.5 h-2.5" />
                      )}
                      {project.badge}
                    </span>
                  )}
                </div>

                {/* Hover Launch Pill */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-full bg-red-600/90 text-white shadow-lg group-hover:bg-red-500 transition-colors">
                    <Play className="w-3 h-3 fill-current" />
                    {project.embeddable ? "Open Sandbox" : "Inspect Preview"}
                  </span>
                </div>
              </button>

              {/* Card Body */}
              <div className="p-5 flex flex-col flex-1 gap-3 font-sans">
                <div>
                  <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-red-500 dark:group-hover:text-red-400 transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                    {project.tagline}
                  </p>
                </div>

                <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed flex-1">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 5).map((s) => (
                    <span
                      key={s}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-900 border border-border text-neutral-600 dark:text-neutral-300"
                    >
                      {s}
                    </span>
                  ))}
                  {project.stack.length > 5 && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 text-neutral-400">
                      +{project.stack.length - 5}
                    </span>
                  )}
                </div>

                {/* Action Links */}
                <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-border/70">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => openSandbox(project, "arch3d")}
                    className="h-7 px-2.5 text-[11px] gap-1 bg-sky-600 hover:bg-sky-700 text-white"
                  >
                    <Box className="w-3 h-3" />
                    3D Arch
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => openSandbox(project, "live")}
                    className="h-7 px-2.5 text-[11px] gap-1 bg-red-600 hover:bg-red-700 text-white"
                  >
                    <Play className="w-3 h-3" />
                    Sandbox
                  </Button>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 px-2.5 text-[11px] gap-1"
                      >
                        <VercelLogo className="w-2.5 h-2.5" />
                        Live
                        <ExternalLink className="w-2.5 h-2.5" />
                      </Button>
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-7 px-2.5 text-[11px] gap-1"
                    >
                      <GitHubLogo className="w-3 h-3" />
                      GitHub
                    </Button>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {/* Native <dialog> Interactive Sandbox */}
      <ProjectSandboxDialog
        project={sandboxProject}
        initialTab={sandboxTab}
        onSelectProject={(p) => setSandboxProject(p)}
        onClose={() => setSandboxProject(null)}
      />
    </section>
  );
}
