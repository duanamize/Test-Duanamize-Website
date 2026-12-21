import type { ReactNode } from "react";

/**
 * "Why Duanamize": each commitment gets its own small animated illustration.
 * Animations wait until the block scrolls into view (data-animate, see Motion.tsx);
 * the resting state is the finished picture, so reduced motion shows it still.
 * Styles: .wd-* in globals.css.
 */
type Point = { title: string; body: string };

const W = (children: ReactNode, label: string) => (
  <svg viewBox="0 0 220 120" role="img" aria-label={label} className="h-auto w-full">
    {children}
  </svg>
);

function ProcessFirst() {
  return W(
    <>
      <path
        className="wd-tangle"
        pathLength={1}
        d="M14 60 C 40 10, 60 110, 80 60 S 110 10, 120 70 S 150 110, 160 50"
        fill="none"
        stroke="#f4a7a3"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        className="wd-straight"
        pathLength={1}
        d="M14 60 H 160"
        fill="none"
        stroke="#bce2b1"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        className="wd-straight-head"
        d="M152 50 L 164 60 L 152 70"
        fill="none"
        stroke="#bce2b1"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g transform="translate(172 38)">
        <g className="wd-chip">
          <rect width="40" height="44" rx="10" fill="#248ecb" />
          <text
            x="20"
            y="28"
            textAnchor="middle"
            fill="#fff"
            fontFamily="var(--font-display)"
            fontSize="15"
            fontWeight="700"
          >
            AI
          </text>
        </g>
      </g>
    </>,
    "A tangled line straightens into an arrow, then an AI block is added at the end",
  );
}

function PrincipalLed() {
  return W(
    <>
      <circle className="wd-ring" cx="110" cy="38" r="26" fill="none" stroke="#248ecb" strokeWidth="2" />
      <circle cx="110" cy="32" r="9" fill="#bce2b1" />
      <path d="M92 54 C 96 44, 124 44, 128 54" fill="#bce2b1" />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`translate(${22 + i * 25} 88)`}>
          <rect className="wd-week" style={{ ["--i" as string]: i }} width="18" height="18" rx="5" fill="#bce2b1" />
          <text
            x="9"
            y="32"
            textAnchor="middle"
            fill="#ffffff"
            fillOpacity="0.6"
            fontFamily="var(--font-sans)"
            fontSize="9"
          >
            W{i + 1}
          </text>
        </g>
      ))}
    </>,
    "A principal with every week of the engagement lit up in turn",
  );
}

function Measured() {
  const bars = [64, 52, 40, 30];
  return W(
    <>
      <line x1="20" y1="100" x2="150" y2="100" stroke="#ffffff" strokeOpacity="0.3" />
      {bars.map((h, i) => (
        <rect
          key={i}
          className="wd-bar"
          style={{ ["--i" as string]: i }}
          x={28 + i * 30}
          y={100 - h}
          width="20"
          height={h}
          rx="4"
          fill={i === 3 ? "#bce2b1" : "#248ecb"}
        />
      ))}
      <g transform="translate(162 26) rotate(-8)">
        <g className="wd-stamp">
          <circle cx="24" cy="24" r="24" fill="none" stroke="#bce2b1" strokeWidth="3" />
          <path
            className="wd-tick"
            pathLength={1}
            d="M13 25 L 21 33 L 36 16"
            fill="none"
            stroke="#bce2b1"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="24"
            y="64"
            textAnchor="middle"
            fill="#bce2b1"
            fontFamily="var(--font-sans)"
            fontSize="9"
            fontWeight="700"
          >
            FINANCE
          </text>
        </g>
      </g>
    </>,
    "Cost bars step down and a finance tick confirms the saving",
  );
}

function YoursToKeep() {
  const items = ["Process", "Data", "Capability"];
  return W(
    <>
      <rect
        x="6"
        y="14"
        width="74"
        height="96"
        rx="10"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.35"
        strokeDasharray="4 4"
      />
      <text
        x="43"
        y="30"
        textAnchor="middle"
        fill="#ffffff"
        fillOpacity="0.6"
        fontFamily="var(--font-sans)"
        fontSize="9"
        fontWeight="600"
      >
        WITH US
      </text>
      <rect
        x="132"
        y="14"
        width="82"
        height="96"
        rx="10"
        fill="#ffffff"
        fillOpacity="0.08"
        stroke="#bce2b1"
        strokeWidth="2"
      />
      <text
        x="173"
        y="30"
        textAnchor="middle"
        fill="#bce2b1"
        fontFamily="var(--font-sans)"
        fontSize="9"
        fontWeight="700"
      >
        YOUR TEAM
      </text>
      {items.map((t, i) => (
        <g key={t} transform={`translate(138 ${40 + i * 22})`}>
          <g className="wd-hand" style={{ ["--i" as string]: i }}>
            <rect width="70" height="17" rx="8.5" fill="#bce2b1" />
            <text
              x="35"
              y="12.5"
              textAnchor="middle"
              fill="#0f2a44"
              fontFamily="var(--font-sans)"
              fontSize="9.5"
              fontWeight="700"
            >
              {t}
            </text>
          </g>
        </g>
      ))}
    </>,
    "Process, data and capability move across to your team",
  );
}

const ART = [ProcessFirst, PrincipalLed, Measured, YoursToKeep];

export default function WhyDuanamize({ points }: { points: Point[] }) {
  return (
    <ul data-animate className="wd mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {points.map((p, i) => {
        const Art = ART[i % ART.length];
        return (
          <li
            key={p.title}
            style={{ ["--c" as string]: i }}
            className="wd-card group flex flex-col rounded-[var(--radius-card)] bg-white/[0.06] p-5 ring-1 ring-white/12 transition-[background-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:bg-white/[0.1] hover:shadow-[0_12px_32px_rgb(0_0_0/0.25)]"
          >
            <div className="rounded-xl bg-white/[0.04] p-3">
              <Art />
            </div>
            <h3 className="mt-5 font-display text-lg font-semibold !text-green">
              <span className="mr-2 text-white/50">{String(i + 1).padStart(2, "0")}</span>
              {p.title}
            </h3>
            <p className="mt-2 text-white/85">{p.body}</p>
          </li>
        );
      })}
    </ul>
  );
}
