"use client";

import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="relative bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.28em] text-teal uppercase">01 — About</p>
          <h2 className="mt-3 font-display text-5xl font-bold tracking-tight text-navy sm:text-6xl">
            about.
          </h2>
        </Reveal>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal delay={0.1}>
            <div className="space-y-5 text-base leading-relaxed text-navy/70 sm:text-lg">
              <p>
                I&apos;m Zain Azam — a digital marketing specialist focused on brand clarity and
                measurable growth. I connect storytelling with systems: the right message, in the
                right channel, with feedback loops that improve every sprint.
              </p>
              <p>
                From social strategy and creative direction to paid media and retention, I build
                campaigns that feel premium and perform with discipline. Less vanity metrics. More
                outcomes that leadership can trust.
              </p>
              <p>
                Whether it&apos;s launching a product narrative, scaling ads, or growing a community —
                I ship work that compounds.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="relative mx-auto w-full max-w-sm">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy via-navy to-teal-dark">
              <div className="absolute inset-0 opacity-40">
                <div className="absolute top-10 left-8 h-40 w-40 rounded-full bg-teal/40 blur-3xl" />
                <div className="absolute right-4 bottom-16 h-32 w-32 rounded-full bg-white/20 blur-2xl" />
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                <div className="font-display text-7xl font-bold text-white/95">ZA</div>
                <div className="mt-3 h-1.5 w-1.5 rounded-full bg-teal" />
                <p className="mt-6 text-sm font-medium tracking-[0.2em] text-white/70 uppercase">
                  Strategy with precision
                </p>
              </div>
            </div>
            <div className="absolute -right-3 -bottom-3 -z-10 h-full w-full rounded-[2rem] border border-teal/40" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
