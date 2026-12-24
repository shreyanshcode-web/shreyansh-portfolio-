"use client";

import React from "react";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaLocationDot,
  FaPhone,
} from "react-icons/fa6";
import { SiLeetcode, SiMedium, SiSubstack } from "react-icons/si";
import { FileText, Play } from "lucide-react";
import Link from "next/link";
import { config } from "@/data/config";
import CertificationsSection from "@/components/sections/certifications";
import { Button } from "@/components/ui/button";

const CONTACT = [
  {
    label: "Email",
    value: config.email,
    href: `mailto:${config.email}`,
    icon: <FaEnvelope />,
  },
  {
    label: "Phone",
    value: config.phone,
    href: "tel:+919453359700",
    icon: <FaPhone />,
  },
  {
    label: "Location",
    value: config.location,
    href: "https://maps.google.com/?q=Kanpur,+India",
    icon: <FaLocationDot />,
  },
  {
    label: "LinkedIn",
    value: "in/shreyansh-singh-7-7-7-7-7-7-",
    href: config.social.linkedin,
    icon: <FaLinkedin />,
  },
  {
    label: "GitHub",
    value: "github.com/shreyanshcode-web",
    href: config.social.github,
    icon: <FaGithub />,
  },
  {
    label: "LeetCode",
    value: "leetcode.com/u/shreyanshcode-web",
    href: config.social.leetcode,
    icon: <SiLeetcode />,
  },
  {
    label: "Medium",
    value: "@snghsher1",
    href: config.social.medium,
    icon: <SiMedium />,
  },
  {
    label: "Substack",
    value: "@shreyanshsingh7777",
    href: config.social.substack,
    icon: <SiSubstack />,
  },
];

const EXPERIENCE = [
  {
    role: "AI Intern",
    org: "FlyRank",
    period: "2025 – 2026",
    detail:
      "Built and evaluated applied AI workflows in production settings, validating agent/model outputs against ground-truth requirements and edge cases.",
  },
  {
    role: "Data Analyst",
    org: "BlueStack",
    period: "2025 – 2026",
    detail:
      "Managed and analyzed fund and market datasets using Python and SQL to perform predictive modeling and deliver forecasts.",
  },
  {
    role: "Volunteer / Full-Stack Contributor",
    org: "Triveni Sansthan (NGO)",
    period: "2024 – 2025",
    detail:
      "Architected and deployed the organization's Next.js + TypeScript Express + Supabase/Redis platform and continue assisting ongoing NGO operations.",
  },
];

const EDUCATION = [
  {
    degree: "B.Tech — Computer Science & Engineering",
    school: "Pranveer Singh Institute of Technology (PSIT), Kanpur",
    detail: "3rd Year (CS-III I) · Expected Graduation 2028",
  },
  {
    degree: "Class XII (Senior Secondary)",
    school: "Sant Atulanand Convent School",
    detail: "2024",
  },
  {
    degree: "Class X (Secondary)",
    school: "Sant Atulanand Convent School",
    detail: "2022",
  },
];

const SKILL_GROUPS = [
  {
    title: "Languages & CS Core",
    items: [
      "Python",
      "Java",
      "Rust",
      "Go",
      "TypeScript",
      "JavaScript",
      "SQL",
      "Data Structures & Algorithms",
      "OOD",
    ],
  },
  {
    title: "AI, ML & Agentic Systems",
    items: [
      "PyTorch",
      "TensorFlow",
      "Hugging Face",
      "Scikit-learn",
      "XGBoost",
      "LightGBM",
      "CatBoost",
      "MCP",
      "RAG & Graph Memory",
      "GRPO RL",
      "Google ADK",
    ],
  },
  {
    title: "Web, APIs & 3D",
    items: [
      "Next.js 15/16",
      "React 19",
      "Vue 3",
      "Tailwind CSS",
      "FastAPI",
      "Flask",
      "Express",
      "gRPC",
      "WebSockets",
      "Three.js",
      "cannon-es",
    ],
  },
  {
    title: "Data, Cloud & Security",
    items: [
      "PostgreSQL/PostGIS",
      "pgvector",
      "Redis",
      "Neo4j",
      "SQLite WAL",
      "Supabase",
      "Firebase",
      "AWS",
      "Google Cloud",
      "Docker",
      "AES-256-GCM",
      "OWASP",
    ],
  },
];

function AboutPage() {
  return (
    <div className="min-h-screen pt-28 pb-20 px-4 md:px-10 max-w-6xl mx-auto font-sans">
      <section className="mb-14">
        <p className="text-xs font-mono uppercase tracking-widest text-red-500 mb-3">
          About Shreyansh Singh
        </p>
        <h1 className="text-5xl md:text-7xl font-display mb-5 text-neutral-900 dark:text-white">
          About Me
        </h1>
        <p className="text-base md:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-3xl">
          Computer Science &amp; Engineering undergraduate (B.Tech, Expected
          2028) specializing in AI/ML, Agentic AI harnesses, bitemporal
          graph-memory systems, applied cybersecurity, and full-stack software
          engineering. I ship verifiable end-to-end projects — from Python/Rust
          CLI agents and FastAPI ML microservices to 20+ deployed Vercel web
          applications — backed by 15 verified industry credentials.
        </p>
        <div className="flex flex-wrap gap-3 mt-6">
          <a href={config.resumeUrl} target="_blank" rel="noopener noreferrer">
            <Button className="gap-2 bg-red-600 hover:bg-red-700 text-white">
              <FileText className="w-4 h-4" />
              Latest Master CV
            </Button>
          </a>
          <Link href="/sandbox">
            <Button variant="outline" className="gap-2 portfolio-glass">
              <Play className="w-4 h-4 text-red-500" />
              Open Project Sandbox
            </Button>
          </Link>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl md:text-3xl font-bold mb-5 text-neutral-900 dark:text-white">
          Experience
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {EXPERIENCE.map((exp) => (
            <div key={exp.org} className="portfolio-glass rounded-xl p-5">
              <p className="text-xs font-mono text-red-500 mb-1">{exp.period}</p>
              <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                {exp.role}
              </h3>
              <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                {exp.org}
              </p>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {exp.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl md:text-3xl font-bold mb-5 text-neutral-900 dark:text-white">
          Technical Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SKILL_GROUPS.map((g) => (
            <div key={g.title} className="portfolio-glass rounded-xl p-5">
              <h3 className="text-xs font-mono uppercase tracking-wider text-red-500 mb-3">
                {g.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-neutral-100 dark:bg-neutral-900 border border-border text-neutral-700 dark:text-neutral-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl md:text-3xl font-bold mb-5 text-neutral-900 dark:text-white">
          Education
        </h2>
        <div className="space-y-3">
          {EDUCATION.map((e) => (
            <div key={e.degree} className="portfolio-glass rounded-xl p-5">
              <p className="font-semibold text-neutral-900 dark:text-white">
                {e.degree}
              </p>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                {e.school}
              </p>
              <p className="text-xs font-mono text-neutral-500 mt-1">
                {e.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl md:text-3xl font-bold mb-2 text-neutral-900 dark:text-white">
          All 15 Verified Certifications
        </h2>
        <CertificationsSection compact />
      </section>

      <section>
        <h2 className="text-2xl md:text-3xl font-bold mb-5 text-neutral-900 dark:text-white">
          Contact &amp; Profiles
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {CONTACT.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="flex items-center gap-3 p-4 rounded-xl portfolio-glass hover:border-red-500/50 transition-colors"
            >
              <span className="text-red-500 text-lg shrink-0">{c.icon}</span>
              <div className="min-w-0">
                <p className="text-[11px] font-mono text-neutral-500">
                  {c.label}
                </p>
                <p className="text-xs font-medium text-neutral-800 dark:text-neutral-200 truncate">
                  {c.value}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
