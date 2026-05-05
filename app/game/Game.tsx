"use client";

import { useEffect, useRef, useState } from "react";
import Egg from "./Egg";
import Scene, { type Mood } from "./Scene";
import Unicorn from "./Unicorn";

type Phase = "egg" | "hatching" | "playing";
type Action = "shower" | "feed" | "haircut" | "walk" | "brush" | "swim";

type Floater = {
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
};

const ACTIONS: {
  key: Action;
  label: string;
  emoji: string;
  bg: string;
  hint: string;
}[] = [
  { key: "shower", label: "Shower", emoji: "🚿", bg: "#bce5ff", hint: "Make me clean!" },
  { key: "feed", label: "Feed", emoji: "🍎", bg: "#ffd1d1", hint: "I'm hungry!" },
  { key: "brush", label: "Brush", emoji: "🪥", bg: "#cfe9ff", hint: "Clean my teeth!" },
  { key: "haircut", label: "Haircut", emoji: "✂️", bg: "#ffe6a8", hint: "Style my mane!" },
  { key: "walk", label: "Walk", emoji: "🐾", bg: "#d6f5c8", hint: "Let's go!" },
  { key: "swim", label: "Swim", emoji: "🏊", bg: "#bce5ff", hint: "Splash time!" },
];

const STAT_DECAY_MS = 1500; // every tick
const STAT_DECAY = 0.018; // 1.8% per tick

export default function Game() {
  const [phase, setPhase] = useState<Phase>("egg");
  const [taps, setTaps] = useState(0);
  const [shaking, setShaking] = useState(false);

  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  // Stats — 0..1, lower = needs more attention
  const [clean, setClean] = useState(1);
  const [fed, setFed] = useState(1);
  const [styled, setStyled] = useState(1);
  const [energy, setEnergy] = useState(1);
  const [teeth, setTeeth] = useState(1);

  // Visuals/interactions
  const [hairLength, setHairLength] = useState(1); // 0..1, drives mane size
  const [activeAction, setActiveAction] = useState<Action | null>(null);
  const [lingerAction, setLingerAction] = useState<Action | null>(null);
  const [floaters, setFloaters] = useState<Floater[]>([]);
  const floaterId = useRef(0);

  // Load high score
  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("babyUnicornHigh") : null;
    if (stored) setHighScore(parseInt(stored, 10) || 0);
  }, []);

  // Persist high score
  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      try {
        localStorage.setItem("babyUnicornHigh", String(score));
      } catch {}
    }
  }, [score, highScore]);

  // Stat decay loop
  useEffect(() => {
    if (phase !== "playing") return;
    const id = setInterval(() => {
      setClean((v) => Math.max(0, v - STAT_DECAY));
      setFed((v) => Math.max(0, v - STAT_DECAY));
      setStyled((v) => Math.max(0, v - STAT_DECAY * 0.7));
      setEnergy((v) => Math.max(0, v - STAT_DECAY * 0.8));
      setTeeth((v) => Math.max(0, v - STAT_DECAY * 0.6));
    }, STAT_DECAY_MS);
    return () => clearInterval(id);
  }, [phase]);

  function tapEgg() {
    if (phase !== "egg") return;
    setShaking(true);
    setTimeout(() => setShaking(false), 350);
    const next = taps + 1;
    setTaps(next);
    if (next >= 6) {
      setPhase("hatching");
      setTimeout(() => setPhase("playing"), 1400);
    }
  }

  function spawnFloater(text: string, color = "#ff4d9d") {
    const id = ++floaterId.current;
    const x = 35 + Math.random() * 30;
    const y = 30 + Math.random() * 20;
    setFloaters((f) => [...f, { id, x, y, text, color }]);
    setTimeout(() => {
      setFloaters((f) => f.filter((fl) => fl.id !== id));
    }, 1100);
  }

  function doAction(a: Action) {
    if (phase !== "playing") return;
    setActiveAction(a);
    setLingerAction(a);
    setTimeout(() => setActiveAction((cur) => (cur === a ? null : cur)), 600);
    setTimeout(() => setLingerAction((cur) => (cur === a ? null : cur)), 3000);

    let gained = 5;
    if (a === "shower") {
      const need = 1 - clean;
      gained = Math.round(5 + need * 20);
      setClean(1);
    } else if (a === "feed") {
      const need = 1 - fed;
      gained = Math.round(5 + need * 20);
      setFed(1);
      setTeeth((t) => Math.max(0, t - 0.15));
    } else if (a === "brush") {
      const need = 1 - teeth;
      gained = Math.round(5 + need * 20);
      setTeeth(1);
    } else if (a === "haircut") {
      const need = 1 - styled;
      gained = Math.round(5 + need * 20);
      setStyled(1);
      setHairLength(0.25); // freshly cut
    } else if (a === "walk") {
      const need = 1 - energy;
      gained = Math.round(5 + need * 20);
      setEnergy(1);
    } else if (a === "swim") {
      const energyNeed = 1 - energy;
      const cleanNeed = 1 - clean;
      gained = Math.round(8 + energyNeed * 14 + cleanNeed * 10);
      setEnergy(1);
      setClean((c) => Math.min(1, c + 0.6));
    }

    setScore((s) => s + gained);
    spawnFloater(`+${gained}`, "#ff4d9d");
  }

  // Hair grows back slowly while playing
  useEffect(() => {
    if (phase !== "playing") return;
    const id = setInterval(() => {
      setHairLength((h) => Math.min(1, h + 0.015));
    }, 1000);
    return () => clearInterval(id);
  }, [phase]);

  function reset() {
    setPhase("egg");
    setTaps(0);
    setScore(0);
    setClean(1);
    setFed(1);
    setStyled(1);
    setEnergy(1);
    setTeeth(1);
    setHairLength(1);
    setFloaters([]);
    setActiveAction(null);
    setLingerAction(null);
  }

  const cracks = Math.min(3, Math.floor(taps / 2));
  const happiest =
    Math.min(clean, fed, styled, energy, teeth) > 0.6 && lingerAction === null;

  const mood: Mood =
    lingerAction === "shower"
      ? "shower"
      : lingerAction === "walk"
        ? "walk"
        : lingerAction === "swim"
          ? "swim"
          : "default";

  return (
    <main
      style={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        position: "relative",
      }}
    >
      <Scene mood={mood} />
      {/* Top bar */}
      <div
        style={{
          width: "100%",
          maxWidth: 520,
          padding: "16px 20px 8px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.7)",
            backdropFilter: "blur(8px)",
            borderRadius: 999,
            padding: "8px 16px",
            fontWeight: 700,
            fontSize: 18,
            color: "#7a2a6b",
            boxShadow: "0 4px 14px rgba(180,90,180,0.15)",
          }}
        >
          ⭐ {score}
        </div>
        <div
          style={{
            background: "rgba(255,255,255,0.5)",
            borderRadius: 999,
            padding: "6px 12px",
            fontSize: 13,
            color: "#7a2a6b",
            fontWeight: 600,
          }}
        >
          Best: {highScore}
        </div>
      </div>

      {/* Title */}
      <h1
        style={{
          margin: "4px 0 8px",
          fontSize: 28,
          textAlign: "center",
          animation: "rainbow-text 4s linear infinite",
          textShadow: "2px 2px 0 #fff",
          position: "relative",
          zIndex: 1,
        }}
      >
        Baby Unicorn
      </h1>

      {/* Stage */}
      <div
        style={{
          flex: 1,
          width: "100%",
          maxWidth: 520,
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 16px",
          zIndex: 1,
        }}
      >
        {/* Sparkles background */}
        <Sparkles />

        {/* Egg / hatching / unicorn stage */}
        <div
          onClick={tapEgg}
          style={{
            cursor: phase === "egg" ? "pointer" : "default",
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 280,
            height: 280,
          }}
        >
          {phase === "egg" && (
            <>
              <Egg cracks={cracks} shaking={shaking} />
              <div
                style={{
                  position: "absolute",
                  bottom: -8,
                  background: "rgba(255,255,255,0.85)",
                  padding: "6px 14px",
                  borderRadius: 999,
                  fontWeight: 700,
                  color: "#7a2a6b",
                  fontSize: 14,
                  boxShadow: "0 4px 12px rgba(180,90,180,0.2)",
                }}
              >
                Tap to crack! ({taps}/6)
              </div>
            </>
          )}

          {phase === "hatching" && (
            <div style={{ animation: "pop 1.4s ease-out", fontSize: 80 }}>✨🦄✨</div>
          )}

          {phase === "playing" && (
            <Unicorn
              hairLength={hairLength}
              dirty={1 - clean}
              toothDirt={1 - teeth}
              bubbles={lingerAction === "shower"}
              walking={lingerAction === "walk"}
              eating={lingerAction === "feed"}
              brushing={lingerAction === "brush"}
              swimming={lingerAction === "swim"}
              happy={happiest}
            />
          )}

          {/* Score floaters */}
          {floaters.map((f) => (
            <div
              key={f.id}
              style={{
                position: "absolute",
                left: `${f.x}%`,
                top: `${f.y}%`,
                color: f.color,
                fontWeight: 800,
                fontSize: 28,
                pointerEvents: "none",
                animation: "float-up 1s ease-out forwards",
                textShadow: "1px 1px 0 #fff",
              }}
            >
              {f.text}
            </div>
          ))}
        </div>

        {/* Stat bars */}
        {phase === "playing" && (
          <div
            style={{
              width: "100%",
              maxWidth: 360,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 8,
              marginTop: 4,
            }}
          >
            <StatBar label="🛁 Clean" value={clean} color="#5cb8ff" />
            <StatBar label="🍎 Full" value={fed} color="#ff7a8a" />
            <StatBar label="🪥 Teeth" value={teeth} color="#86d0ff" />
            <StatBar label="💇 Mane" value={styled} color="#ffb84d" />
            <StatBar label="⚡ Energy" value={energy} color="#7ad96a" />
          </div>
        )}
      </div>

      {/* Bottom action panel */}
      {phase === "playing" && (
        <div
          style={{
            width: "100%",
            maxWidth: 520,
            padding: "12px 16px 24px",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 10,
            position: "relative",
            zIndex: 1,
          }}
        >
          {ACTIONS.map((a) => {
            const stat =
              a.key === "shower"
                ? clean
                : a.key === "feed"
                  ? fed
                  : a.key === "brush"
                    ? teeth
                    : a.key === "haircut"
                      ? styled
                      : a.key === "swim"
                        ? Math.min(energy, clean)
                        : energy;
            const needs = stat < 0.4;
            return (
              <button
                key={a.key}
                onClick={() => doAction(a.key)}
                style={{
                  background: a.bg,
                  border: needs ? "3px solid #ff4d9d" : "3px solid rgba(255,255,255,0.6)",
                  borderRadius: 18,
                  padding: "12px 6px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 4,
                  fontWeight: 700,
                  color: "#4a2a6b",
                  fontSize: 13,
                  boxShadow: "0 6px 0 rgba(0,0,0,0.08), 0 8px 20px rgba(180,90,180,0.18)",
                  transition: "transform 0.1s",
                  transform: activeAction === a.key ? "scale(0.94)" : "scale(1)",
                  position: "relative",
                  animation: needs ? "wiggle 0.6s ease-in-out infinite" : undefined,
                }}
              >
                <span style={{ fontSize: 30 }}>{a.emoji}</span>
                <span>{a.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Reset button */}
      {phase === "playing" && (
        <button
          onClick={reset}
          style={{
            position: "absolute",
            top: 14,
            right: 14,
            zIndex: 2,
            background: "rgba(255,255,255,0.6)",
            border: "none",
            borderRadius: 999,
            padding: "6px 10px",
            fontSize: 12,
            color: "#7a2a6b",
            fontWeight: 600,
          }}
        >
          🔄 New Egg
        </button>
      )}
    </main>
  );
}

function StatBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.7)",
        borderRadius: 12,
        padding: "6px 10px",
        fontSize: 12,
        fontWeight: 700,
        color: "#4a2a6b",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span>{label}</span>
        <span>{Math.round(value * 100)}%</span>
      </div>
      <div
        style={{
          height: 8,
          background: "rgba(0,0,0,0.08)",
          borderRadius: 999,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${value * 100}%`,
            height: "100%",
            background: color,
            transition: "width 0.4s ease",
            borderRadius: 999,
          }}
        />
      </div>
    </div>
  );
}

function Sparkles() {
  const items = Array.from({ length: 14 }, (_, i) => i);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {items.map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${(i * 53) % 100}%`,
            top: `${(i * 37) % 100}%`,
            fontSize: 12 + (i % 4) * 4,
            opacity: 0.7,
            animation: `sparkle ${2 + (i % 4)}s ease-in-out infinite`,
            animationDelay: `${i * 0.2}s`,
          }}
        >
          ✨
        </div>
      ))}
    </div>
  );
}
