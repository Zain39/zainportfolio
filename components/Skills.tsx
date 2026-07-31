"use client";

import { Reveal } from "./Reveal";
import { certifications, skills, tools } from "@/lib/data";

export function Skills() {
  const groups = ["Paid", "Analytics", "Creative", "CRM", "Ops"] as const;

  return (
    <section id="skills" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.28em] text-teal uppercase">03 — Skills</p>
          <h2 className="mt-3 font-display text-5xl font-bold tracking-tight text-navy sm:text-6xl">
            skills.
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-2.5">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-navy/15 bg-white px-4 py-2 text-sm font-medium text-navy transition hover:border-teal hover:text-teal-dark"
            >
              {skill}
            </span>
          ))}
        </Reveal>

        <Reveal delay={0.15} className="mt-16">
          <h3 className="font-display text-2xl font-bold text-navy">tools.</h3>
        </Reveal>

        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {groups.map((group, gi) => (
            <Reveal key={group} delay={0.08 * gi}>
              <p className="mb-3 text-[11px] font-semibold tracking-[0.2em] text-teal uppercase">
                {group}
              </p>
              <ul className="space-y-2">
                {tools
                  .filter((t) => t.group === group)
                  .map((t) => (
                    <li
                      key={t.name}
                      className="border-b border-gray py-2 text-sm font-medium text-navy"
                    >
                      {t.name}
                    </li>
                  ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-16">
          <h3 className="font-display text-2xl font-bold text-navy">certifications.</h3>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c) => (
              <div
                key={c}
                className="rounded-xl border border-gray bg-white px-4 py-4 text-sm font-medium text-navy"
              >
                {c}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
