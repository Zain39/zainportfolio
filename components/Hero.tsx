"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-end overflow-hidden gradient-mesh pt-28 pb-16 sm:items-center sm:pb-24"
    >
      <div className="noise pointer-events-none absolute inset-0 opacity-60" />

      {/* Atmospheric brand plane */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-1/2 left-1/2 h-[min(72vw,520px)] w-[min(72vw,520px)] -translate-x-1/2 -translate-y-[48%] rounded-full bg-teal/[0.12]"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.2 }}
          className="absolute top-[18%] right-[8%] hidden h-40 w-40 rounded-full border border-navy/10 lg:block"
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-8">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-5 text-xs font-semibold tracking-[0.28em] text-teal uppercase"
          >
            Digital Marketing Specialist
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(2.75rem,8vw,5.5rem)] leading-[0.95] font-extrabold tracking-tight text-navy"
          >
            Zain Azam
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42 }}
            className="mt-6 max-w-md text-base leading-relaxed text-navy/65 sm:text-lg"
          >
            I turn brand ambition into measurable growth — strategy, creative systems, and
            performance media that compounds.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3.5 text-sm font-semibold text-navy transition hover:bg-teal-dark hover:text-white"
            >
              View work
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-navy/20 bg-white/60 px-6 py-3.5 text-sm font-semibold text-navy backdrop-blur transition hover:border-teal hover:text-teal-dark"
            >
              Hire me
            </a>
          </motion.div>
        </div>

        {/* Dominant brand visual — not a card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex aspect-square w-full max-w-[420px] items-center justify-center"
        >
          <div className="absolute inset-[8%] rounded-full bg-gradient-to-br from-teal/25 via-white to-navy/5" />
          <div className="absolute inset-[18%] rounded-full border border-navy/10" />
          <div className="absolute inset-[28%] rounded-full border border-dashed border-teal/40" />

          <div className="relative z-10 text-center">
            <svg width="140" height="140" viewBox="0 0 80 80" fill="none" aria-hidden>
              <path
                d="M40 6C21.222 6 6 21.222 6 40c0 12.4 6.64 23.28 16.56 29.12"
                stroke="#0F172A"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M66.4 56.8C71.2 51.6 74 44.8 74 40 74 21.222 58.778 6 40 6"
                stroke="#0F172A"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <text
                x="40"
                y="50"
                textAnchor="middle"
                fill="#0F172A"
                fontFamily="var(--font-display), sans-serif"
                fontSize="28"
                fontWeight="700"
              >
                ZA
              </text>
              <circle cx="62" cy="62" r="5.5" fill="#14B8A6" />
            </svg>
            <p className="mt-3 text-[11px] font-semibold tracking-[0.3em] text-teal uppercase">
              Strategy · Media · Growth
            </p>
          </div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[12%] left-[4%] rounded-full border border-navy/10 bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-navy backdrop-blur"
          >
            Brand
          </motion.div>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            className="absolute top-[22%] right-[2%] rounded-full border border-navy/10 bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-navy backdrop-blur"
          >
            Ads
          </motion.div>
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
            className="absolute bottom-[18%] left-[0%] rounded-full border border-navy/10 bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-navy backdrop-blur"
          >
            Social
          </motion.div>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
            className="absolute right-[6%] bottom-[12%] rounded-full border border-navy/10 bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-navy backdrop-blur"
          >
            Growth
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
