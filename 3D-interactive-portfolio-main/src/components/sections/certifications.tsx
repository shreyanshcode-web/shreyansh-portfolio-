"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Award, ExternalLink, ShieldCheck } from "lucide-react";
import {
  CERT_CATEGORIES,
  CERTIFICATIONS,
  CertCategory,
} from "@/data/certifications";
import { cn } from "@/lib/utils";
import {
  SiCisco,
  SiGoogle,
  SiKaggle,
  SiNeo4J,
  SiOracle,
} from "react-icons/si";

function IssuerIcon({ issuer }: { issuer: string }) {
  switch (issuer) {
    case "Oracle":
      return <SiOracle className="w-5 h-5 text-red-500" />;
    case "Google":
      return <SiGoogle className="w-4 h-4 text-blue-500" />;
    case "Cisco":
      return <SiCisco className="w-5 h-5 text-sky-500" />;
    case "Neo4j":
      return <SiNeo4J className="w-4 h-4 text-cyan-500" />;
    case "Kaggle":
      return <SiKaggle className="w-4 h-4 text-sky-400" />;
    default:
      return <Award className="w-4 h-4 text-amber-500" />;
  }
}

export default function CertificationsSection({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [active, setActive] = useState<CertCategory>("All");

  const filtered = useMemo(
    () =>
      active === "All"
        ? CERTIFICATIONS
        : CERTIFICATIONS.filter((c) => c.category === active),
    [active]
  );

  return (
    <section
      id="certifications"
      className={cn(
        "relative z-[2] max-w-7xl mx-auto px-4 md:px-8",
        compact ? "py-10" : "py-24"
      )}
    >
      {!compact && (
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/30 bg-red-500/10 text-red-500 dark:text-red-400 text-xs font-mono uppercase tracking-widest mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            Verified on LinkedIn · {CERTIFICATIONS.length} Credentials
          </div>
          <h2
            className={cn(
              "bg-clip-text text-4xl md:text-6xl font-bold text-transparent",
              "bg-gradient-to-b from-black/90 to-black/50",
              "dark:bg-gradient-to-b dark:from-white dark:to-white/40"
            )}
          >
            Certifications
          </h2>
          <p className="mt-3 text-sm md:text-base text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto font-sans">
            All {CERTIFICATIONS.length} industry credentials, cloud certifications,
            job simulations, and competition badges — click any card to verify on
            Oracle, Credly, Google Skills, Neo4j, or Forage.
          </p>
        </div>
      )}

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {CERT_CATEGORIES.map((cat) => {
          const count =
            cat === "All"
              ? CERTIFICATIONS.length
              : CERTIFICATIONS.filter((c) => c.category === cat).length;
          const isActive = active === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-xs font-mono transition-all border",
                isActive
                  ? "bg-red-600 text-white border-red-500 shadow-md shadow-red-500/20"
                  : "portfolio-glass text-neutral-700 dark:text-neutral-300 hover:border-red-500/50"
              )}
            >
              {cat}{" "}
              <span className={isActive ? "text-red-100" : "text-neutral-400"}>
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((cert, idx) => (
          <motion.a
            key={cert.id}
            href={cert.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.2) }}
            className="group portfolio-glass rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-red-500/50 hover:-translate-y-0.5 transition-all"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-border flex items-center justify-center shrink-0">
                    <IssuerIcon issuer={cert.issuer} />
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      {cert.issuer}
                    </p>
                    <p className="text-[11px] font-sans text-neutral-500">
                      {cert.issued}
                      {cert.expires ? ` · Exp ${cert.expires}` : ""}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-neutral-400 group-hover:text-red-500 transition-colors shrink-0" />
              </div>

              <h3 className="text-sm font-semibold font-sans text-neutral-900 dark:text-neutral-100 leading-snug mb-3 group-hover:text-red-500 dark:group-hover:text-red-400 transition-colors">
                {cert.title}
              </h3>

              <div className="flex flex-wrap gap-1.5">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-900/90 text-neutral-600 dark:text-neutral-300 border border-border"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-border/60 text-[11px] font-mono">
              <span className="text-neutral-500 truncate max-w-[65%]">
                {cert.credentialId ? `ID: ${cert.credentialId}` : "Verified Badge"}
              </span>
              <span className="text-red-600 dark:text-red-400 group-hover:underline">
                Verify →
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
