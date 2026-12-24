"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import projects, { Project } from "@/data/projects";
import { SandboxWorkspace } from "@/components/project-sandbox";

export default function SandboxPage() {
  const [selected, setSelected] = useState<Project>(projects[0]);

  return (
    <div className="min-h-screen pt-20 pb-8 px-3 md:px-6 max-w-[1600px] mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-500 hover:text-red-400 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Portfolio
          </Link>
          <span className="text-neutral-600">/</span>
          <h1 className="inline-flex items-center gap-2 text-lg md:text-xl font-bold font-sans text-neutral-900 dark:text-white">
            <Sparkles className="w-4 h-4 text-red-500" />
            Interactive Project Sandbox
          </h1>
        </div>
        <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
          {projects.filter((p) => p.embeddable).length} live embeddable sandboxes ·{" "}
          {projects.length} total projects
        </p>
      </div>

      <SandboxWorkspace
        project={selected}
        onSelectProject={(p) => setSelected(p)}
      />
    </div>
  );
}
