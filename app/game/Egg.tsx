"use client";

type Props = {
  cracks: number; // 0..3
  shaking: boolean;
};

export default function Egg({ cracks, shaking }: Props) {
  return (
    <div
      style={{
        animation: shaking ? "shake 0.4s ease-in-out" : "bounce 2.4s ease-in-out infinite",
      }}
    >
      <svg viewBox="0 0 220 260" width="220" height="260">
        <defs>
          <radialGradient id="eggGrad" cx="40%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#ffe4f4" />
            <stop offset="100%" stopColor="#e6c8e0" />
          </radialGradient>
        </defs>

        <ellipse
          cx="110"
          cy="140"
          rx="92"
          ry="115"
          fill="url(#eggGrad)"
          stroke="#c89bbe"
          strokeWidth="3"
        />

        {/* Pastel speckles */}
        <circle cx="70" cy="80" r="6" fill="#ffb6d8" opacity="0.7" />
        <circle cx="150" cy="100" r="4" fill="#b6d8ff" opacity="0.7" />
        <circle cx="90" cy="150" r="5" fill="#d8b6ff" opacity="0.7" />
        <circle cx="160" cy="180" r="6" fill="#ffd8b6" opacity="0.7" />
        <circle cx="60" cy="200" r="4" fill="#b6ffd8" opacity="0.7" />
        <circle cx="130" cy="60" r="3" fill="#ffd86c" opacity="0.7" />

        {/* Cracks appear progressively */}
        {cracks >= 1 && (
          <path
            d="M 80 70 L 95 95 L 78 110 L 92 130"
            stroke="#5b3a52"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        )}
        {cracks >= 2 && (
          <path
            d="M 130 80 L 115 110 L 138 130 L 120 160 L 142 178"
            stroke="#5b3a52"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        )}
        {cracks >= 3 && (
          <>
            <path
              d="M 60 150 L 80 165 L 70 190 L 95 205"
              stroke="#5b3a52"
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M 150 200 L 130 215 L 160 230"
              stroke="#5b3a52"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
    </div>
  );
}
