"use client";

import { Reveal, CountUp } from "./Reveal";
import { stats } from "@/lib/data";

export function Stats() {
  const ticker = [
    "Brand",
    "Marketing",
    "Social Media",
    "Strategy",
    "Analytics",
    "Paid Media",
    "Growth",
    "Content",
  ];

  return (
    <section aria-label="Impact metrics">
      <div className="bg-navy">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px sm:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="px-5 py-8 sm:px-6 sm:py-10">
              <div className="font-display text-3xl font-bold text-white sm:text-4xl">
                <CountUp value={s.value} />
              </div>
              <p className="mt-2 text-sm text-white/55">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="overflow-hidden border-y border-gray bg-white py-3">
        <div className="marquee-track flex w-max items-center gap-6 whitespace-nowrap">
          {[...ticker, ...ticker].map((item, i) => (
            <span key={`${item}-${i}`} className="flex items-center gap-6 text-sm font-semibold text-navy">
              {item}
              <span className="text-teal" aria-hidden>
                +
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
