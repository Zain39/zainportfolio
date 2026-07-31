"use client";

import { Reveal } from "./Reveal";
import { Logo } from "./Logo";
import { socials } from "@/lib/data";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="noise pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-teal/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.28em] text-teal uppercase">06 — Contact</p>
          <h2 className="mt-4 font-display text-[clamp(2.5rem,8vw,5rem)] leading-[0.95] font-bold tracking-tight text-navy">
            thank you!
          </h2>
          <p className="mt-4 max-w-md text-lg text-navy/60">
            Looking forward to building the next campaign with you.
          </p>
        </Reveal>

        <Reveal delay={0.12} className="mt-12 flex flex-wrap items-center gap-4">
          <a
            href="mailto:hello@zainazam.com"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-teal-dark"
          >
            <Mail className="h-4 w-4" />
            hello@zainazam.com
          </a>
          <span className="inline-flex items-center gap-2 text-sm text-navy/55">
            <MapPin className="h-4 w-4 text-teal" />
            Available worldwide
          </span>
        </Reveal>

        <Reveal delay={0.2} className="mt-14 flex flex-wrap gap-6">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition hover:text-teal"
            >
              {s.label}
              <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-gray bg-navy py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
        <Logo showWordmark size={36} variant="light" />
        <p className="text-xs text-white/45">
          © {new Date().getFullYear()} Zain Azam. Crafted with precision.
        </p>
      </div>
    </footer>
  );
}
