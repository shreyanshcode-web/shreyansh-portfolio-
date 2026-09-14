"use client";
import React from "react";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaLocationDot,
  FaPhone,
} from "react-icons/fa6";
import {
  SiGit,
  SiNeo4J,
  SiOracle,
  SiPython,
} from "react-icons/si";
import { FcDataSheet } from "react-icons/fc";

const CONTACT = [
  { label: "Email", value: "shreyansh.singh.20.12.2005@gmail.com", href: "mailto:shreyansh.singh.20.12.2005@gmail.com", icon: <FaEnvelope /> },
  { label: "Phone", value: "+91 9453359700", href: "tel:+919453359700", icon: <FaPhone /> },
  { label: "Location", value: "Kanpur, India", href: "https://maps.google.com/?q=Kanpur, India", icon: <FaLocationDot /> },
  { label: "LinkedIn", value: "linkedin.com/in/shreyansh-singh-7-7-7-7-7-7-", href: "https://www.linkedin.com/in/shreyansh-singh-7-7-7-7-7-7-/", icon: <FaLinkedin /> },
  { label: "GitHub", value: "github.com/shreyanshcode-web", href: "https://github.com/shreyanshcode-web", icon: <FaGithub /> },
];

const EDUCATION = [
  { degree: "B.Tech in Computer Science and Engineering", school: "PSIT College", detail: "4th Semester, Ongoing" },
  { degree: "Class 12 (CBSE)", school: "Sant Atulanand Convent School", detail: "72.29%" },
  { degree: "Class 10 (CBSE)", school: "Sant Atulanand Convent School", detail: "79.80%" },
];

const CERTIFICATIONS = [
  { name: "Oracle Cloud — Data Science Professional", icon: <SiOracle size={20} /> },
  { name: "Oracle Cloud — Generative AI Professional", icon: <SiOracle size={20} /> },
  { name: "Oracle Cloud — AI Foundations Associate", icon: <SiOracle size={20} /> },
  { name: "Industry Experience: J.P. Morgan Quantitative Research Virtual Experience", icon: null },
  { name: "Industry Experience: J.P. Morgan Software Engineering Virtual Experience", icon: null },
  { name: "Database: Neo4j Certified Professional", icon: <SiNeo4J size={20} /> },
];

const SKILLS = [
  { name: "Python", icon: <SiPython size={28} />, color: "#3776ab" },
  { name: "Data Processing & Cleaning", icon: <FcDataSheet size={28} />, color: "#217346" },
  { name: "API / Live-Data Integration", icon: <SiGit size={28} />, color: "#f05032" },
  { name: "Automation Logic", icon: <SiGit size={28} />, color: "#f05032" },
  { name: "Basic Machine Learning", icon: <SiPython size={28} />, color: "#ff6f00" },
  { name: "Git / GitHub", icon: <SiGit size={28} />, color: "#f05032" },
  { name: "Neo4j", icon: <SiNeo4J size={28} />, color: "#018bff" },
  { name: "Excel", icon: <FcDataSheet size={28} />, color: "#217346" },
];

function AboutPage() {
  return (
    <div className="min-h-screen pt-28 pb-20 px-4 md:px-12 lg:px-24 max-w-5xl mx-auto">
      {/* Header */}
      <section className="mb-16">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 text-neutral-800 dark:text-neutral-100">
          About Me
        </h1>
        <p className="text-lg md:text-xl text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-3xl">
          Computer Science undergraduate (B.Tech, 4th semester) with hands-on
          project experience in Python, data processing pipelines, and
          automation. Comfortable working independently across a full build —
          structuring and cleaning data, integrating APIs and live data feeds,
          and building automation logic on top. Detail-oriented, fast at
          picking up new tools, and looking to grow into data engineering and
          automation-focused work.
        </p>
      </section>

      {/* Contact */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-6 text-neutral-800 dark:text-neutral-100">
          Contact
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CONTACT.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="flex items-center gap-3 p-4 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white/60 dark:bg-neutral-900/60 backdrop-blur-sm hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <span className="text-neutral-500 text-xl">{c.icon}</span>
              <div>
                <p className="text-sm text-neutral-400">{c.label}</p>
                <p className="text-sm font-medium text-neutral-700 dark:text-neutral-200 break-all">
                  {c.value}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Technical Skills */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-6 text-neutral-800 dark:text-neutral-100">
          Technical Skills
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {SKILLS.map((s) => (
            <div
              key={s.name}
              className="flex flex-col items-center gap-2 p-4 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white/60 dark:bg-neutral-900/60 backdrop-blur-sm"
            >
              <span style={{ color: s.color }}>{s.icon}</span>
              <p className="text-xs text-center text-neutral-600 dark:text-neutral-300 font-medium">
                {s.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-6 text-neutral-800 dark:text-neutral-100">
          Education
        </h2>
        <div className="space-y-4">
          {EDUCATION.map((e) => (
            <div
              key={e.degree}
              className="p-4 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white/60 dark:bg-neutral-900/60 backdrop-blur-sm"
            >
              <p className="font-semibold text-neutral-800 dark:text-neutral-100">
                {e.degree}
              </p>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                {e.school}
              </p>
              <p className="text-sm text-neutral-400">{e.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-6 text-neutral-800 dark:text-neutral-100">
          Certifications
        </h2>
        <div className="space-y-3">
          {CERTIFICATIONS.map((c) => (
            <div
              key={c.name}
              className="flex items-center gap-3 p-4 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white/60 dark:bg-neutral-900/60 backdrop-blur-sm"
            >
              {c.icon && <span className="text-neutral-400">{c.icon}</span>}
              <p className="text-sm font-medium text-neutral-700 dark:text-neutral-200">
                {c.name}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AboutPage;