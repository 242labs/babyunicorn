"use client";

export type Mood = "default" | "shower" | "walk" | "swim";

export default function Scene({ mood }: { mood: Mood }) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        transition: "opacity 0.4s ease",
        pointerEvents: "none",
      }}
    >
      {mood === "default" && <DefaultScene />}
      {mood === "shower" && <ShowerScene />}
      {mood === "walk" && <WalkScene />}
      {mood === "swim" && <SwimScene />}
    </div>
  );
}

function fill(bg: string): React.CSSProperties {
  return {
    position: "absolute",
    inset: 0,
    background: bg,
  };
}

function DefaultScene() {
  return (
    <div
      style={fill(
        "linear-gradient(180deg, #ffe6f7 0%, #e6d6ff 50%, #d6e6ff 100%)",
      )}
    />
  );
}

function ShowerScene() {
  return (
    <>
      <div
        style={fill(
          "linear-gradient(180deg, #cfe9ff 0%, #a7d6ff 60%, #7cc0ff 100%)",
        )}
      />
      {/* Bathroom tile pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.5) 2px, transparent 2px)",
          backgroundSize: "44px 44px",
          opacity: 0.5,
        }}
      />
      {/* Falling drops */}
      {Array.from({ length: 14 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${(i * 17) % 100}%`,
            top: "-20px",
            width: 6,
            height: 14,
            borderRadius: "50% 50% 60% 60%",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.9), rgba(140,200,255,0.9))",
            animation: `drop ${0.8 + (i % 5) * 0.15}s linear infinite`,
            animationDelay: `${i * 0.13}s`,
          }}
        />
      ))}
      <style>{`
        @keyframes drop {
          0% { transform: translateY(-20px); opacity: 0; }
          15% { opacity: 1; }
          100% { transform: translateY(120vh); opacity: 0.7; }
        }
      `}</style>
    </>
  );
}

function WalkScene() {
  return (
    <>
      <div
        style={fill(
          "linear-gradient(180deg, #b3e0ff 0%, #d6f0ff 55%, #fff7d6 75%, #b8e89b 100%)",
        )}
      />
      {/* Sun */}
      <div
        style={{
          position: "absolute",
          top: 30,
          right: 40,
          width: 70,
          height: 70,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, #fff36c 0%, #ffd86c 60%, rgba(255,216,108,0) 100%)",
          boxShadow: "0 0 40px rgba(255,216,108,0.6)",
        }}
      />
      {/* Clouds */}
      {[
        { top: "12%", left: "10%", scale: 1, dur: 28 },
        { top: "20%", left: "55%", scale: 0.8, dur: 35 },
        { top: "32%", left: "30%", scale: 0.6, dur: 42 },
      ].map((c, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: c.top,
            left: c.left,
            transform: `scale(${c.scale})`,
            animation: `drift ${c.dur}s linear infinite`,
          }}
        >
          <div
            style={{
              width: 90,
              height: 30,
              background: "#ffffff",
              borderRadius: 30,
              boxShadow:
                "20px -14px 0 -4px #fff, -22px -10px 0 -8px #fff, 40px 0 0 -4px #fff",
            }}
          />
        </div>
      ))}
      {/* Grass tufts at the bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 60,
          background:
            "linear-gradient(180deg, transparent 0%, #8ed673 40%, #6cba56 100%)",
        }}
      />
      {Array.from({ length: 14 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            bottom: 14,
            left: `${(i * 7.5) % 100}%`,
            width: 0,
            height: 0,
            borderLeft: "5px solid transparent",
            borderRight: "5px solid transparent",
            borderBottom: `${14 + (i % 4) * 4}px solid #4f9e3e`,
          }}
        />
      ))}
      <style>{`
        @keyframes drift {
          0% { transform: translateX(-20vw) scale(var(--s, 1)); }
          100% { transform: translateX(120vw) scale(var(--s, 1)); }
        }
      `}</style>
    </>
  );
}

function SwimScene() {
  return (
    <>
      <div
        style={fill(
          "linear-gradient(180deg, #aee2ff 0%, #5fb6e8 30%, #2a7fbf 70%, #154f86 100%)",
        )}
      />
      {/* Wavy light bands */}
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: `${15 + i * 14}%`,
            height: 2,
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)",
            animation: `wave ${4 + i * 0.4}s ease-in-out infinite`,
            animationDelay: `${i * 0.3}s`,
          }}
        />
      ))}
      {/* Rising bubbles */}
      {Array.from({ length: 22 }).map((_, i) => {
        const size = 8 + (i % 5) * 4;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${(i * 11) % 100}%`,
              bottom: -20,
              width: size,
              height: size,
              borderRadius: "50%",
              background:
                "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.95), rgba(180,220,255,0.4))",
              border: "1px solid rgba(255,255,255,0.7)",
              animation: `rise ${4 + (i % 6) * 0.5}s linear infinite`,
              animationDelay: `${i * 0.18}s`,
            }}
          />
        );
      })}
      {/* Little fish */}
      {[
        { top: "55%", dur: 14, delay: 0 },
        { top: "70%", dur: 18, delay: 4 },
      ].map((f, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: f.top,
            left: "-10%",
            fontSize: 22,
            animation: `swimAcross ${f.dur}s linear infinite`,
            animationDelay: `${f.delay}s`,
          }}
        >
          🐠
        </div>
      ))}
      <style>{`
        @keyframes wave {
          0%, 100% { transform: translateX(-10px); }
          50% { transform: translateX(10px); }
        }
        @keyframes rise {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translateY(-110vh) translateX(20px); opacity: 0; }
        }
        @keyframes swimAcross {
          0% { transform: translateX(0); }
          100% { transform: translateX(120vw); }
        }
      `}</style>
    </>
  );
}
