"use client";

import { Reveal } from "./Reveal";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <section className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end gap-5">
            <span className="font-display text-6xl font-bold text-outline text-navy/20 sm:text-7xl">
              05
            </span>
            <h2 className="font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">
              what others say
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1} className={i === 2 ? "lg:row-span-1" : ""}>
              <blockquote className="relative flex h-full flex-col rounded-2xl border border-gray bg-white p-7">
                <span className="font-display text-5xl leading-none text-teal/30" aria-hidden>
                  &ldquo;
                </span>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-navy/75">{t.quote}</p>
                <footer className="mt-8 border-t border-gray pt-5">
                  <div className="font-semibold text-navy">{t.name}</div>
                  <div className="mt-0.5 text-sm text-navy/50">{t.role}</div>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
