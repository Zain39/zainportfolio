type LogoProps = {
  className?: string;
  showWordmark?: boolean;
  size?: number;
  variant?: "dark" | "light";
};

export function Logo({
  className = "",
  showWordmark = false,
  size = 56,
  variant = "dark",
}: LogoProps) {
  const ink = variant === "light" ? "#FFFFFF" : "#0F172A";
  const word = variant === "light" ? "text-white" : "text-navy";

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Zain Azam logo"
      >
        <path
          d="M40 6C21.222 6 6 21.222 6 40c0 12.4 6.64 23.28 16.56 29.12"
          stroke={ink}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M66.4 56.8C71.2 51.6 74 44.8 74 40 74 21.222 58.778 6 40 6"
          stroke={ink}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <text
          x="40"
          y="48"
          textAnchor="middle"
          fill={ink}
          fontFamily="var(--font-display), sans-serif"
          fontSize="26"
          fontWeight="700"
          letterSpacing="-0.5"
        >
          ZA
        </text>
        <circle cx="62" cy="62" r="5" fill="#14B8A6" />
      </svg>
      {showWordmark && (
        <div className="leading-tight">
          <div
            className={`font-display text-sm font-bold tracking-[0.12em] uppercase sm:text-base ${word}`}
          >
            Zain Azam
          </div>
          <div className="text-[10px] font-semibold tracking-[0.22em] text-teal uppercase">
            Digital Marketing
          </div>
        </div>
      )}
    </div>
  );
}
