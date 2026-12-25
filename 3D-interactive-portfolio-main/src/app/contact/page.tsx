import React from "react";
import ContactForm from "@/components/ContactForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { config } from "@/data/config";

export default function ContactPage() {
  return (
    <main className="min-h-screen max-w-3xl mx-auto px-4 md:px-8 pt-28 pb-20">
      <div className="text-center mb-10">
        <p className="text-xs font-mono uppercase tracking-widest text-red-500 mb-2">
          Get In Touch
        </p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white">
          Contact Me
        </h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-3">
          Reach me directly at{" "}
          <a
            href={`mailto:${config.email}`}
            className="text-red-600 dark:text-red-400 underline underline-offset-4"
          >
            {config.email}
          </a>{" "}
          or send a message below.
        </p>
      </div>

      <Card className="portfolio-glass rounded-2xl border border-border">
        <CardHeader>
          <CardTitle className="text-2xl font-sans">Send a Message</CardTitle>
          <CardDescription className="font-sans">
            Messages route through Resend when configured, or fall back to the
            portfolio companion API.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ContactForm />
        </CardContent>
      </Card>
    </main>
  );
}
