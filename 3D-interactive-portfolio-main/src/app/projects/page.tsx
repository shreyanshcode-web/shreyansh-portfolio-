"use client";
import React from "react";
import Link from "next/link";

const PROJECTS = [
  {
    name: "VentureIQ",
    tagline: "AI Financial Analysis Platform",
    description:
      "Processes and analyzes company financial data to surface insights and recommendations. Designed data processing pipelines to structure and clean large financial datasets, and built automated analysis logic for decision support focused on real-time insights and scalable architecture.",
    skills: ["Python", "Data Processing", "API Integration", "Automation"],
    github: "https://github.com/shreyanshcode-web",
  },
  {
    name: "Evo AI Wallet",
    tagline: "Crypto Wallet with Live Market Analysis",
    description:
      "Crypto wallet application that analyzes live market data to identify investment opportunities. Integrated real-time data feeds and market APIs, and built an automated recommendation layer on top of continuously updating data.",
    skills: ["Python", "Real-time APIs", "Automation", "React"],
    github: "https://github.com/shreyanshcode-web",
  },
  {
    name: "PROACT Agent",
    tagline: "AI Coding Assistant",
    description:
      "AI-powered coding assistant for code generation, debugging, and automation. Built using Python and a GPT-based architecture with automated code completion and bug detection. Focused on structuring and processing code-related data for developer productivity.",
    skills: ["Python", "OpenAI API", "Automation", "NLP"],
    github: "https://github.com/shreyanshcode-web",
  },
  {
    name: "Viraasat",
    tagline: "Local Artisans Platform",
    description:
      "Platform supporting local artisans through digital presence and product discovery. Worked on full-stack features covering data presentation, usability, and accessibility.",
    skills: ["React", "Node.js", "Full-Stack", "Accessibility"],
    github: "https://github.com/shreyanshcode-web",
  },
  {
    name: "Adaptive Learning Engine",
    tagline: "Personalized by User Behavior",
    description:
      "System that adapts learning content based on user performance and behavior. Implemented logic to process and structure behavioral/performance data for personalization.",
    skills: ["Python", "Machine Learning", "Data Processing"],
    github: "https://github.com/shreyanshcode-web",
  },
  {
    name: "Research Blogs Platform",
    tagline: "Technical & Research Publishing",
    description:
      "Content platform for publishing technical and research-based articles. Implemented a dynamic content management system supporting structured content and rich media.",
    skills: ["React", "Node.js", "CMS", "Content Management"],
    github: "https://github.com/shreyanshcode-web",
  },
];

function ProjectsPage() {
  return (
    <div className="min-h-screen pt-28 pb-20 px-4 md:px-12 lg:px-24 max-w-5xl mx-auto">
      <h1 className="text-5xl md:text-7xl font-bold mb-4 text-neutral-800 dark:text-neutral-100">
        Projects
      </h1>
      <p className="text-lg text-neutral-500 dark:text-neutral-400 mb-12">
        A selection of projects I&apos;ve worked on — from AI platforms to developer tools.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project) => (
          <div
            key={project.name}
            className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white/60 dark:bg-neutral-900/60 backdrop-blur-sm hover:bg-neutral-100 dark:hover:bg-neutral-800/80 transition-colors flex flex-col"
          >
            <h3 className="text-xl font-bold text-neutral-800 dark:text-neutral-100">
              {project.name}
            </h3>
            <p className="text-sm text-neutral-400 mb-3">{project.tagline}</p>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed mb-4 flex-1">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs px-2 py-1 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700"
                >
                  {skill}
                </span>
              ))}
            </div>
            <Link
              href={project.github}
              target="_blank"
              className="text-sm font-medium text-neutral-600 dark:text-neutral-300 underline hover:text-neutral-900 dark:hover:text-white transition-colors"
            >
              View on GitHub →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProjectsPage;