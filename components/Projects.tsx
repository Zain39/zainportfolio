"use client";

import { Reveal, CountUp } from "./Reveal";
import { caseStudies, projectCategories } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

const themeStyles = {
  dark: "bg-navy text-white",
  blue: "bg-[#1A346C] text-white",
  light: "bg-surface text-navy",
  mint: "bg-[#ECFDF5] text-navy",
} as const;

export function Projects() {
  return (
    <section id="projects" className="bg-white">
      <div className="bg-navy py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end gap-6">
              <span className="font-display text-7xl font-bold text-outline text-white/30 sm:text-8xl">
                00
              </span>
              <div>
                <p className="text-xs font-semibold tracking-[0.28em] text-teal uppercase">
                  Selected work
                </p>
                <h2 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
                  notable projects
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {projectCategories.map((cat, i) => (
              <Reveal key={cat.title} delay={i * 0.08}>
                <article className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-teal/40 hover:bg-white/[0.06]">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-bold text-white">{cat.title}</h3>
                    <ArrowUpRight className="h-5 w-5 text-teal opacity-0 transition group-hover:opacity-100" />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {cat.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-medium text-white/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <ul className="mt-5 space-y-2">
                    {cat.highlights.map((h) => (
                      <li key={h} className="text-sm text-white/55">
                        — {h}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="divide-y divide-gray">
        {caseStudies.map((study) => (
          <article key={study.id} className={themeStyles[study.theme]}>
            <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
              <Reveal>
                <div className="flex flex-wrap items-end gap-5">
                  <span
                    className={`font-display text-6xl font-bold sm:text-7xl ${
                      study.theme === "dark" || study.theme === "blue"
                        ? "text-outline text-white/25"
                        : "text-outline text-navy/20"
                    }`}
                  >
                    {study.id}
                  </span>
                  <div>
                    <p
                      className={`text-xs font-semibold tracking-[0.24em] uppercase ${
                        study.theme === "dark" || study.theme === "blue" ? "text-teal" : "text-teal-dark"
                      }`}
                    >
                      {study.brand}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{study.title}</h3>
                  </div>
                </div>
                <p
                  className={`mt-6 max-w-2xl text-base leading-relaxed ${
                    study.theme === "dark" || study.theme === "blue"
                      ? "text-white/65"
                      : "text-navy/65"
                  }`}
                >
                  {study.summary}
                </p>
              </Reveal>

              <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {study.metrics.map((m, i) => (
                  <Reveal key={m.label} delay={i * 0.06}>
                    <div
                      className={`rounded-2xl p-5 ${
                        study.theme === "dark" || study.theme === "blue"
                          ? "bg-black/35"
                          : "bg-navy text-white"
                      }`}
                    >
                      <div className="flex items-baseline gap-1">
                        <span className="font-display text-3xl font-bold text-teal">
                          <CountUp value={m.value} />
                          {m.suffix}
                        </span>
                        <span className="text-teal" aria-hidden>
                          ↑
                        </span>
                      </div>
                      <p
                        className={`mt-2 text-sm ${
                          study.theme === "dark" || study.theme === "blue"
                            ? "text-white/55"
                            : "text-white/60"
                        }`}
                      >
                        {m.label}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
