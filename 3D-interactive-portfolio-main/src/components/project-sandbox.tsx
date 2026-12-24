"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  CheckCircle2,
  ExternalLink,
  Image as ImageIcon,
  Layers,
  Loader2,
  Maximize2,
  Monitor,
  Play,
  RefreshCw,
  ShieldAlert,
  Smartphone,
  Tablet,
  X,
} from "lucide-react";
import projects, { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { GitHubLogo, VercelLogo } from "./icons/brand-icons";
import Project3DArchitecture from "./project-3d-architecture";
import { Button } from "./ui/button";

type ViewportMode = "desktop" | "tablet" | "mobile";
export type SandboxTab = "live" | "arch3d" | "screenshot" | "details";

interface SandboxInnerProps {
  project: Project;
  initialTab?: SandboxTab;
  onSelectProject: (p: Project) => void;
  onClose?: () => void;
  isModal?: boolean;
}

export function SandboxWorkspace({
  project,
  initialTab,
  onSelectProject,
  onClose,
  isModal = false,
}: SandboxInnerProps) {
  const [tab, setTab] = useState<SandboxTab>(
    initialTab ?? (project.embeddable ? "live" : "arch3d")
  );
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [iframeKey, setIframeKey] = useState(0);
  const [iframeLoading, setIframeLoading] = useState(true);

  useEffect(() => {
    if (initialTab) {
      setTab(initialTab);
    } else if (tab === "live" && !project.embeddable) {
      setTab("arch3d");
    }
    setIframeLoading(true);
    setIframeKey((k) => k + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project.id, initialTab]);

  const widthClass =
    viewport === "mobile"
      ? "max-w-[390px]"
      : viewport === "tablet"
      ? "max-w-[768px]"
      : "max-w-full";

  return (
    <div
      className={cn(
        "flex flex-col bg-neutral-950 text-neutral-100 border border-neutral-800 overflow-hidden",
        isModal
          ? "h-[90dvh] w-full rounded-2xl"
          : "h-[calc(100dvh-7.5rem)] min-h-[640px] rounded-2xl"
      )}
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-neutral-800 bg-neutral-900/90">
        <div className="flex items-center gap-3 min-w-0">
          <div className="hidden sm:flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-sm md:text-base font-bold truncate font-sans">
                {project.title}
              </h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-red-500/15 text-red-400 border border-red-500/30 shrink-0">
                {project.category}
              </span>
            </div>
            <p className="text-[11px] text-neutral-400 truncate font-sans">
              {project.tagline}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white text-black text-xs font-semibold hover:bg-neutral-200 transition-colors"
            >
              <VercelLogo className="w-3 h-3" />
              Live
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-neutral-700 bg-neutral-900 text-neutral-100 text-xs font-semibold hover:border-neutral-500 transition-colors"
          >
            <GitHubLogo className="w-3.5 h-3.5" />
            Code
          </a>
          {project.githubSecondary && (
            <a
              href={project.githubSecondary.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-neutral-700 bg-neutral-900 text-neutral-100 text-xs font-semibold hover:border-neutral-500 transition-colors"
            >
              <GitHubLogo className="w-3.5 h-3.5" />
              3D Studio
            </a>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project sandbox"
              className="p-1.5 rounded-lg border border-neutral-700 bg-neutral-900 text-neutral-300 hover:text-white hover:border-red-500 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Body Split */}
      <div className="flex flex-1 min-h-0">
        {/* Left Project Switcher */}
        <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-neutral-800 bg-neutral-950/90 overflow-y-auto">
          <div className="px-3 py-2.5 border-b border-neutral-800 text-[10px] font-mono uppercase tracking-widest text-neutral-400">
            All Projects ({projects.length})
          </div>
          <div className="p-2 flex flex-col gap-1">
            {projects.map((p) => {
              const active = p.id === project.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectProject(p)}
                  className={cn(
                    "w-full text-left px-2.5 py-2 rounded-lg transition-all flex items-center gap-2.5 border font-sans",
                    active
                      ? "bg-red-600/15 border-red-500/60 text-white"
                      : "border-transparent text-neutral-400 hover:bg-neutral-900 hover:text-neutral-200"
                  )}
                >
                  <img
                    src={p.src}
                    alt=""
                    width={40}
                    height={26}
                    loading="lazy"
                    className="w-10 h-6 rounded object-cover object-top border border-neutral-800 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium truncate">{p.title}</p>
                    <p className="text-[10px] font-mono text-neutral-500 truncate">
                      {p.embeddable ? "● Live + 3D Arch" : "◈ 3D Arch + Preview"}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Viewer */}
        <div className="flex-1 flex flex-col min-w-0 min-h-0">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-neutral-800 bg-neutral-900/50">
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => setTab("arch3d")}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono transition-colors",
                  tab === "arch3d"
                    ? "bg-red-600 text-white"
                    : "text-neutral-400 hover:text-white hover:bg-neutral-800"
                )}
              >
                <Box className="w-3 h-3" />
                3D Architecture
              </button>
              <button
                type="button"
                onClick={() => setTab("live")}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono transition-colors",
                  tab === "live"
                    ? "bg-red-600 text-white"
                    : "text-neutral-400 hover:text-white hover:bg-neutral-800"
                )}
              >
                <Play className="w-3 h-3" />
                Live Sandbox
              </button>
              <button
                type="button"
                onClick={() => setTab("screenshot")}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono transition-colors",
                  tab === "screenshot"
                    ? "bg-red-600 text-white"
                    : "text-neutral-400 hover:text-white hover:bg-neutral-800"
                )}
              >
                <ImageIcon className="w-3 h-3" />
                Screenshot
              </button>
              <button
                type="button"
                onClick={() => setTab("details")}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono transition-colors",
                  tab === "details"
                    ? "bg-red-600 text-white"
                    : "text-neutral-400 hover:text-white hover:bg-neutral-800"
                )}
              >
                <Layers className="w-3 h-3" />
                Specs
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <select
                aria-label="Switch project"
                value={project.id}
                onChange={(e) => {
                  const found = projects.find((x) => x.id === e.target.value);
                  if (found) onSelectProject(found);
                }}
                className="lg:hidden bg-neutral-900 border border-neutral-700 text-neutral-200 text-xs rounded-md px-2 py-1 max-w-[160px]"
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>

              {tab === "live" && project.embeddable && (
                <>
                  <div className="hidden sm:flex items-center bg-neutral-900 border border-neutral-800 rounded-md p-0.5">
                    {(
                      [
                        { id: "desktop", icon: Monitor, label: "Desktop" },
                        { id: "tablet", icon: Tablet, label: "Tablet" },
                        { id: "mobile", icon: Smartphone, label: "Mobile" },
                      ] as const
                    ).map(({ id, icon: Icon, label }) => (
                      <button
                        key={id}
                        type="button"
                        aria-label={`${label} viewport`}
                        onClick={() => setViewport(id)}
                        className={cn(
                          "p-1 rounded transition-colors",
                          viewport === id
                            ? "bg-neutral-700 text-white"
                            : "text-neutral-400 hover:text-white"
                        )}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    aria-label="Reload sandbox"
                    onClick={() => {
                      setIframeLoading(true);
                      setIframeKey((k) => k + 1);
                    }}
                    className="p-1.5 rounded-md border border-neutral-800 bg-neutral-900 text-neutral-300 hover:text-white"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Content Stage */}
          <div className="flex-1 min-h-0 overflow-auto bg-[#09090b] p-3 md:p-4 flex items-center justify-center">
            {tab === "arch3d" ? (
              <Project3DArchitecture projectId={project.id} />
            ) : tab === "live" && project.embeddable && project.live ? (
              <div
                className={cn(
                  "relative w-full h-full mx-auto rounded-xl overflow-hidden border border-neutral-800 bg-neutral-900 transition-all duration-300",
                  widthClass
                )}
              >
                {iframeLoading && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-neutral-950/90 z-10 text-neutral-300">
                    <Loader2 className="w-6 h-6 animate-spin text-red-500" />
                    <p className="text-xs font-mono">
                      Booting live sandbox: {project.live.replace("https://", "")}
                    </p>
                    <button
                      type="button"
                      onClick={() => setTab("arch3d")}
                      className="text-[11px] font-mono text-sky-400 underline hover:text-white"
                    >
                      Explore 3D Wireframe Architecture instead
                    </button>
                  </div>
                )}
                <iframe
                  key={`${project.id}-${iframeKey}`}
                  src={project.live}
                  title={`${project.title} live sandbox`}
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads"
                  referrerPolicy="strict-origin-when-cross-origin"
                  onLoad={() => setIframeLoading(false)}
                  className="w-full h-full border-0 bg-white"
                />
              </div>
            ) : tab === "live" && !project.embeddable ? (
              <div className="max-w-3xl w-full flex flex-col items-center gap-4 text-center">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-mono">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                  Frame Preview Restricted — Showing Capture + 3D Architecture
                </div>
                <p className="text-xs md:text-sm text-neutral-400 font-sans max-w-xl">
                  {project.embedNote}
                </p>
                <div className="w-full rounded-xl overflow-hidden border border-neutral-800 bg-neutral-900">
                  <img
                    src={project.src}
                    alt={`${project.title} screenshot`}
                    className="w-full h-auto max-h-[380px] object-cover object-top"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Button
                    type="button"
                    onClick={() => setTab("arch3d")}
                    className="gap-2 bg-sky-600 hover:bg-sky-700 text-white"
                  >
                    <Box className="w-4 h-4" />
                    View 3D Architecture
                  </Button>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="gap-2 bg-red-600 hover:bg-red-700 text-white">
                        <VercelLogo className="w-3.5 h-3.5" />
                        Open Live App
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Button>
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" className="gap-2">
                      <GitHubLogo className="w-4 h-4" />
                      GitHub Repo
                    </Button>
                  </a>
                </div>
              </div>
            ) : tab === "screenshot" ? (
              <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                <div className="max-w-5xl w-full rounded-xl overflow-hidden border border-neutral-800 bg-neutral-900 shadow-2xl">
                  <img
                    src={project.src}
                    alt={`${project.title} live capture`}
                    className="w-full h-auto max-h-[70dvh] object-contain mx-auto bg-neutral-950"
                  />
                </div>
                <div className="flex items-center gap-3 text-xs font-mono text-neutral-400">
                  <span>Captured preview</span>
                  <a
                    href={project.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-red-400 hover:underline"
                  >
                    <Maximize2 className="w-3 h-3" />
                    Full size
                  </a>
                </div>
              </div>
            ) : (
              <div className="max-w-3xl w-full self-start py-4 px-2 space-y-6 font-sans">
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-widest text-red-400 mb-2">
                    Overview
                  </h3>
                  <p className="text-sm md:text-base text-neutral-200 leading-relaxed">
                    {project.summary}
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-neutral-800 bg-neutral-900/70">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-2">
                    System Flow
                  </h3>
                  <p className="text-xs md:text-sm font-mono text-neutral-200 leading-relaxed">
                    {project.architecture}
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-widest text-red-400 mb-3">
                    Key Engineering Highlights
                  </h3>
                  <ul className="space-y-2.5">
                    {project.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm text-neutral-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-2.5">
                    Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-700 text-neutral-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Native <dialog> modal wrapper following Modern Web Guidance */
export function ProjectSandboxDialog({
  project,
  initialTab,
  onSelectProject,
  onClose,
}: {
  project: Project | null;
  initialTab?: SandboxTab;
  onSelectProject: (p: Project) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  // Safari fallback for closedby="any" light dismiss
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={project ? `${project.title} Project Sandbox` : "Project Sandbox"}
      onClose={() => {
        if (ref.current) ref.current.returnValue = "";
        onClose();
      }}
      {...({ closedby: "any" } as any)}
      className="w-[96vw] max-w-[1440px] max-h-[92dvh] p-0 bg-transparent border-0 overflow-visible m-auto"
    >
      {project && (
        <SandboxWorkspace
          project={project}
          initialTab={initialTab}
          onSelectProject={onSelectProject}
          onClose={() => ref.current?.close()}
          isModal
        />
      )}
    </dialog>
  );
}
