"use client";

import { Reveal } from "./Reveal";
import { education, experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="work" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.28em] text-teal uppercase">
            02 — Experience
          </p>
          <h2 className="mt-3 font-display text-5xl font-bold tracking-tight text-navy sm:text-6xl">
            experience.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-10">
            {experience.map((job, i) => (
              <Reveal key={job.role} delay={i * 0.08}>
                <article className="border-l-2 border-teal/40 pl-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-navy">{job.role}</h3>
                    <span className="text-xs font-semibold tracking-wide text-teal uppercase">
                      {job.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-navy/50">{job.company}</p>
                  <ul className="mt-4 space-y-2">
                    {job.points.map((p) => (
                      <li key={p} className="text-sm leading-relaxed text-navy/70">
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <div>
            <Reveal>
              <h3 className="font-display text-2xl font-bold text-navy">education.</h3>
            </Reveal>
            <div className="mt-8 space-y-6">
              {education.map((ed, i) => (
                <Reveal key={ed.title} delay={0.1 + i * 0.08}>
                  <div className="flex items-start justify-between gap-4 border-b border-gray pb-5">
                    <div>
                      <p className="font-semibold text-navy">{ed.title}</p>
                      <p className="mt-1 text-sm text-navy/55">{ed.org}</p>
                    </div>
                    <span className="shrink-0 text-xs font-semibold text-teal">{ed.period}</span>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3} className="mt-10 rounded-2xl bg-navy p-6 text-white">
              <p className="text-sm leading-relaxed text-white/75">
                Recognized for campaign craft and stakeholder clarity — always optimizing for
                outcomes, not activity.
              </p>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex text-sm font-semibold text-teal transition hover:text-white"
              >
                See on LinkedIn →
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
