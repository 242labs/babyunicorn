"use client";

type Props = {
  hairLength: number; // 0 short -> 1 long
  dirty: number; // 0 clean -> 1 muddy
  toothDirt: number; // 0 sparkly -> 1 yellow
  bubbles: boolean;
  walking: boolean;
  eating: boolean;
  brushing: boolean;
  swimming: boolean;
  happy: boolean;
};

export default function Unicorn({
  hairLength,
  dirty,
  toothDirt,
  bubbles,
  walking,
  eating,
  brushing,
  swimming,
  happy,
}: Props) {
  const maneLen = 18 + hairLength * 50; // controls hair length
  const tailLen = 20 + hairLength * 40;

  return (
    <div
      style={{
        position: "relative",
        width: 260,
        height: 260,
        animation: swimming
          ? "paddle 0.7s ease-in-out infinite"
          : walking
            ? "bounce 0.5s ease-in-out infinite"
            : happy
              ? "wiggle 1s ease-in-out infinite"
              : "bounce 2s ease-in-out infinite",
      }}
    >
      <svg viewBox="0 0 260 260" width="260" height="260">
        <defs>
          <radialGradient id="bodyGrad" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#ffe1f3" />
          </radialGradient>
          <linearGradient id="maneGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff6ec7" />
            <stop offset="33%" stopColor="#ffd86c" />
            <stop offset="66%" stopColor="#6cffb8" />
            <stop offset="100%" stopColor="#6cb8ff" />
          </linearGradient>
          <linearGradient id="hornGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff36c" />
            <stop offset="100%" stopColor="#ffb86c" />
          </linearGradient>
        </defs>

        {/* tail */}
        <path
          d={`M 70 165 Q ${50 - tailLen / 2} ${175 + tailLen / 3} ${50 - tailLen} ${190 + tailLen / 2}`}
          stroke="url(#maneGrad)"
          strokeWidth="14"
          strokeLinecap="round"
          fill="none"
        />

        {/* body */}
        <ellipse
          cx="130"
          cy="170"
          rx="68"
          ry="52"
          fill="url(#bodyGrad)"
          stroke="#e9b8d8"
          strokeWidth="2"
        />

        {/* legs */}
        <rect x="92" y="200" width="16" height="35" rx="6" fill="url(#bodyGrad)" stroke="#e9b8d8" strokeWidth="2" />
        <rect x="118" y="200" width="16" height="35" rx="6" fill="url(#bodyGrad)" stroke="#e9b8d8" strokeWidth="2" />
        <rect x="148" y="200" width="16" height="35" rx="6" fill="url(#bodyGrad)" stroke="#e9b8d8" strokeWidth="2" />
        <rect x="174" y="200" width="16" height="35" rx="6" fill="url(#bodyGrad)" stroke="#e9b8d8" strokeWidth="2" />

        {/* head */}
        <ellipse
          cx="180"
          cy="110"
          rx="48"
          ry="44"
          fill="url(#bodyGrad)"
          stroke="#e9b8d8"
          strokeWidth="2"
        />

        {/* snout */}
        <ellipse cx="215" cy="125" rx="18" ry="13" fill="#fff" stroke="#e9b8d8" strokeWidth="2" />
        <circle cx="222" cy="120" r="2" fill="#a86b8c" />
        <circle cx="222" cy="128" r="2" fill="#a86b8c" />

        {/* mouth + teeth */}
        <path
          d="M 208 132 Q 215 138 224 134"
          stroke="#a86b8c"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
        />
        <rect
          x="212"
          y="133"
          width="4"
          height="5"
          rx="1"
          fill={toothColor(toothDirt)}
          stroke="#a86b8c"
          strokeWidth="0.8"
        />
        <rect
          x="217"
          y="133"
          width="4"
          height="5"
          rx="1"
          fill={toothColor(toothDirt)}
          stroke="#a86b8c"
          strokeWidth="0.8"
        />

        {/* ear */}
        <path d="M 158 78 L 168 60 L 178 82 Z" fill="#ffd6f0" stroke="#e9b8d8" strokeWidth="2" />

        {/* horn */}
        <path
          d="M 188 70 L 196 32 L 204 70 Z"
          fill="url(#hornGrad)"
          stroke="#d9931f"
          strokeWidth="1.5"
        />
        {/* horn spirals */}
        <path d="M 190 65 L 202 65" stroke="#d9931f" strokeWidth="1.2" fill="none" />
        <path d="M 192 55 L 200 55" stroke="#d9931f" strokeWidth="1.2" fill="none" />
        <path d="M 193 46 L 199 46" stroke="#d9931f" strokeWidth="1.2" fill="none" />

        {/* mane */}
        <path
          d={`M 165 80 Q ${145 - maneLen / 4} ${100 + maneLen / 6} ${135 - maneLen / 3} ${130 + maneLen / 2}`}
          stroke="url(#maneGrad)"
          strokeWidth="22"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M 175 75 Q ${160 - maneLen / 5} ${95 + maneLen / 6} ${150 - maneLen / 4} ${120 + maneLen / 3}`}
          stroke="url(#maneGrad)"
          strokeWidth="14"
          strokeLinecap="round"
          fill="none"
          opacity="0.85"
        />

        {/* forelock */}
        <path
          d="M 178 78 Q 175 92 188 100"
          stroke="url(#maneGrad)"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />

        {/* eye */}
        <ellipse cx="195" cy="105" rx="5" ry="7" fill="#3b1f4a" />
        <circle cx="196.5" cy="103" r="1.6" fill="#fff" />

        {/* cheek */}
        <circle cx="208" cy="118" r="5" fill="#ffb6d8" opacity="0.7" />

        {/* mud splotches */}
        {dirty > 0.05 && (
          <g opacity={Math.min(1, dirty)}>
            <ellipse cx="120" cy="178" rx="14" ry="6" fill="#7a4a2a" />
            <ellipse cx="160" cy="190" rx="10" ry="5" fill="#7a4a2a" />
            <circle cx="100" cy="160" r="5" fill="#7a4a2a" />
            <circle cx="180" cy="115" r="3" fill="#7a4a2a" />
          </g>
        )}

        {/* eating apple */}
        {eating && (
          <g style={{ animation: "pop 0.3s ease-out" }}>
            <circle cx="240" cy="128" r="9" fill="#ff5c5c" />
            <path d="M 240 119 Q 244 116 246 120" stroke="#3a7a2a" strokeWidth="2" fill="none" />
          </g>
        )}

        {/* brushing toothbrush */}
        {brushing && (
          <g style={{ transformOrigin: "232px 138px", animation: "shake 0.4s ease-in-out infinite" }}>
            <rect x="228" y="136" width="22" height="5" rx="2" fill="#7a5cff" />
            <rect x="226" y="133" width="6" height="11" rx="1.5" fill="#ffffff" stroke="#a86b8c" strokeWidth="0.6" />
            <line x1="227" y1="135" x2="231" y2="135" stroke="#cfd9ff" strokeWidth="0.6" />
            <line x1="227" y1="137" x2="231" y2="137" stroke="#cfd9ff" strokeWidth="0.6" />
            <line x1="227" y1="139" x2="231" y2="139" stroke="#cfd9ff" strokeWidth="0.6" />
            <line x1="227" y1="141" x2="231" y2="141" stroke="#cfd9ff" strokeWidth="0.6" />
          </g>
        )}
        {brushing && (
          <g>
            <text x="206" y="118" fontSize="10" style={{ animation: "sparkle 0.8s ease-in-out infinite" }}>✨</text>
            <text x="225" y="115" fontSize="8" style={{ animation: "sparkle 1s ease-in-out infinite" }}>✨</text>
          </g>
        )}
      </svg>

      {/* Bubbles overlay */}
      {bubbles && (
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: `${15 + (i * 11) % 80}%`,
                top: `${30 + (i * 17) % 50}%`,
                width: 18 + (i % 3) * 6,
                height: 18 + (i % 3) * 6,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.95), rgba(180,220,255,0.6))",
                border: "1px solid rgba(255,255,255,0.8)",
                animation: `float-up ${1 + (i % 3) * 0.3}s ease-out infinite`,
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Swim bubbles trailing from the unicorn */}
      {swimming && (
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {[...Array(14)].map((_, i) => {
            const size = 8 + (i % 4) * 5;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: `${10 + (i * 13) % 80}%`,
                  bottom: `${(i * 7) % 30}%`,
                  width: size,
                  height: size,
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.95), rgba(180,220,255,0.4))",
                  border: "1px solid rgba(255,255,255,0.7)",
                  animation: `swim-bubble ${1.4 + (i % 4) * 0.3}s ease-in infinite`,
                  animationDelay: `${i * 0.12}s`,
                }}
              />
            );
          })}
          <style>{`
            @keyframes swim-bubble {
              0% { transform: translateY(0) scale(0.6); opacity: 0; }
              20% { opacity: 1; }
              100% { transform: translateY(-180px) scale(1.2); opacity: 0; }
            }
            @keyframes paddle {
              0%, 100% { transform: translateY(0) rotate(-3deg); }
              50% { transform: translateY(-6px) rotate(3deg); }
            }
          `}</style>
        </div>
      )}
    </div>
  );
}

function toothColor(dirt: number) {
  // Lerp from white (#ffffff) to yellow (#e6c878) as dirt rises 0..1
  const d = Math.max(0, Math.min(1, dirt));
  const r = Math.round(255 + (230 - 255) * d);
  const g = Math.round(255 + (200 - 255) * d);
  const b = Math.round(255 + (120 - 255) * d);
  return `rgb(${r}, ${g}, ${b})`;
}
