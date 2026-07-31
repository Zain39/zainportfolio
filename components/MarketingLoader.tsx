"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Logo } from "./Logo";

const STAGES = [
  "Audience mapped",
  "Creative brief locked",
  "Channels allocated",
  "Campaign live",
];

type MarketingLoaderProps = {
  onComplete: () => void;
};

export function MarketingLoader({ onComplete }: MarketingLoaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = "";
          onComplete();
        },
      });

      document.body.style.overflow = "hidden";

      tl.fromTo(
        ".loader-logo",
        { scale: 0.85, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, ease: "power3.out" },
      )
        .fromTo(
          ".loader-arc",
          { strokeDashoffset: 180 },
          { strokeDashoffset: 0, duration: 1, ease: "power2.inOut" },
          "-=0.3",
        )
        .fromTo(
          ".loader-dot",
          { scale: 0 },
          { scale: 1, duration: 0.35, ease: "back.out(2)" },
          "-=0.2",
        )
        .to(
          {},
          {
            duration: 1.6,
            onUpdate() {
              const p = Math.min(100, Math.round(this.progress() * 100));
              setProgress(p);
              setStage(Math.min(3, Math.floor(this.progress() * 4)));
            },
          },
        )
        .to(".loader-center", {
          opacity: 0,
          scale: 0.96,
          duration: 0.35,
          ease: "power2.in",
        })
        .to(
          ".loader-door-left",
          { xPercent: -100, duration: 0.9, ease: "power4.inOut" },
          "doors",
        )
        .to(
          ".loader-door-right",
          { xPercent: 100, duration: 0.9, ease: "power4.inOut" },
          "doors",
        )
        .to(root, { autoAlpha: 0, duration: 0.2 }, "-=0.15");
    }, root);

    return () => {
      ctx.revert();
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      <div className="loader-door-left absolute inset-y-0 left-0 w-1/2 bg-navy">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-[18%] left-[12%] h-24 w-24 rounded-full border border-teal/40" />
          <div className="absolute bottom-[22%] left-[28%] h-px w-32 bg-gradient-to-r from-teal/50 to-transparent" />
          <div className="absolute top-[45%] left-[20%] font-display text-6xl font-bold text-white/[0.04]">
            REACH
          </div>
        </div>
      </div>
      <div className="loader-door-right absolute inset-y-0 right-0 w-1/2 bg-navy">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-[30%] right-[16%] h-16 w-16 rotate-12 border border-teal/30" />
          <div className="absolute bottom-[30%] right-[22%] h-px w-40 bg-gradient-to-l from-teal/50 to-transparent" />
          <div className="absolute top-[50%] right-[12%] font-display text-6xl font-bold text-white/[0.04]">
            CONVERT
          </div>
        </div>
      </div>

      {/* Funnel seam glow */}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-teal to-transparent opacity-70" />

      <div className="loader-center relative z-10 flex w-[min(92vw,380px)] flex-col items-center gap-8 px-6 text-center">
        <div className="loader-logo relative">
          <svg width="88" height="88" viewBox="0 0 80 80" fill="none" aria-hidden>
            <path
              className="loader-arc"
              d="M40 6C21.222 6 6 21.222 6 40c0 12.4 6.64 23.28 16.56 29.12"
              stroke="#E5E7EB"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="180"
              strokeDashoffset="180"
            />
            <path
              className="loader-arc"
              d="M66.4 56.8C71.2 51.6 74 44.8 74 40 74 21.222 58.778 6 40 6"
              stroke="#E5E7EB"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="180"
              strokeDashoffset="180"
            />
            <text
              x="40"
              y="48"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="var(--font-display), sans-serif"
              fontSize="26"
              fontWeight="700"
            >
              ZA
            </text>
            <circle className="loader-dot" cx="62" cy="62" r="5" fill="#14B8A6" />
          </svg>
        </div>

        <div>
          <p className="font-display text-lg font-semibold tracking-wide text-white">
            Opening the funnel
          </p>
          <p className="mt-2 text-sm text-gray-muted">{STAGES[stage]}</p>
        </div>

        <div className="w-full">
          <div className="mb-2 flex justify-between text-[11px] font-medium tracking-[0.18em] text-gray-muted uppercase">
            <span>Campaign boot</span>
            <span>{progress}%</span>
          </div>
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-teal transition-[width] duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="grid w-full grid-cols-3 gap-3 text-center">
          {[
            { k: "CTR", v: "2.8%" },
            { k: "ROAS", v: "4.1x" },
            { k: "Reach", v: "1.2M" },
          ].map((m) => (
            <div key={m.k} className="rounded-lg border border-white/10 bg-white/5 px-2 py-2.5">
              <div className="text-[10px] tracking-wider text-gray-muted uppercase">{m.k}</div>
              <div className="mt-0.5 font-display text-sm font-semibold text-teal">{m.v}</div>
            </div>
          ))}
        </div>
      </div>

      <span className="sr-only">
        <Logo />
      </span>
    </div>
  );
}
