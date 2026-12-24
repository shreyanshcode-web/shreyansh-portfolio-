"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { config } from "@/data/config";

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="relative z-[2] min-h-[85vh] max-w-7xl mx-auto px-4 md:px-8 py-20"
    >
      <Link href={"#contact"}>
        <h2
          className={cn(
            "bg-clip-text text-4xl text-center text-transparent md:text-6xl font-bold",
            "bg-gradient-to-b from-black/90 to-black/50",
            "dark:bg-gradient-to-b dark:from-white dark:to-white/40"
          )}
        >
          LET&apos;S WORK <br />
          TOGETHER
        </h2>
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        <Card className="portfolio-glass rounded-2xl border border-border">
          <CardHeader>
            <CardTitle className="text-3xl font-sans">Contact Form</CardTitle>
            <CardDescription className="font-sans">
              Reach me directly at{" "}
              <a
                href={`mailto:${config.email}`}
                className="text-red-600 dark:text-red-400 underline underline-offset-4"
              >
                {config.email}
              </a>{" "}
              or drop a message here.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>

        <div className="portfolio-glass rounded-2xl p-8 flex flex-col justify-center gap-5 font-sans border border-border">
          <p className="text-xs font-mono uppercase tracking-widest text-red-500">
            Open to Opportunities · 2027
          </p>
          <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white leading-snug">
            Let&apos;s build reliable AI, distributed systems, and crisp web products.
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Currently pursuing B.Tech CSE at PSIT Kanpur (Expected 2028). Available
            for AI/ML, SDE, Application Security, and Technical Support internships
            in Bengaluru, Hyderabad, Pune, Delhi NCR, or Remote.
          </p>
          <div className="flex flex-wrap gap-3 pt-2 text-xs font-mono">
            <Link
              href={config.resumeUrl}
              target="_blank"
              className="px-3.5 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors"
            >
              Download Master CV
            </Link>
            <Link
              href="/sandbox"
              className="px-3.5 py-2 rounded-lg border border-border hover:border-red-500/50 transition-colors"
            >
              Launch Sandbox
            </Link>
            <a
              href={config.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-lg border border-border hover:border-red-500/50 transition-colors"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
export default ContactSection;
