import { useState, useEffect, useCallback } from 'react';
import LogoLetter from './LogoLetter';

export default function LoadingScreen({ onDone }) {
  const [started, setStarted] = useState(false);
  const [phase, setPhase] = useState(0);
  const [glitch, setGlitch] = useState(false);
  const [progress, setProgress] = useState(0);
  const [lines, setLines] = useState([]);

  const bootLines = [
    "AWAKENING ANCIENT TRIALS...",
    "SHARPENING SOUL BLADES [400 NODES]",
    "CALIBRATING DUNGEON DEPTHS [4 LEVELS]",
    "RESONATING ANCIENT SOUND-GATES...",
    "CONJURING PARTICLE MISTS...",
    "CONSULTING THE SCROLLS OF KNOWLEDGE...",
    "THE DEPTHS ARE READY. ENTER DUNGEON HUNTER.",
  ];

  const handleStart = useCallback(() => {
    if (started) return;
    setStarted(true);

    setTimeout(() => setPhase(1), 300);
    setTimeout(() => setPhase(2), 1400);

    let lineIdx = 0;
    const lineTimer = setInterval(() => {
      if (lineIdx < bootLines.length) {
        setLines(l => [...l, bootLines[lineIdx]]);
        lineIdx++;
        setProgress(Math.round((lineIdx / bootLines.length) * 100));
      } else {
        clearInterval(lineTimer);
      }
    }, 280);

    setTimeout(onDone, 2800);
  }, [started, onDone]);

  useEffect(() => {
    if (!started) return;
    let g = 0;
    const glitchTimer = setInterval(() => {
      if (g++ > 5) { clearInterval(glitchTimer); return; }
      setGlitch(true);
      setTimeout(() => setGlitch(false), 80);
    }, 500);
    return () => clearInterval(glitchTimer);
  }, [started]);

  return (
    <div 
      onClick={handleStart}
      style={{
        position: "fixed", inset: 0,
        background: "radial-gradient(circle at center, #1a0505 0%, #000000 100%)",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        fontFamily: "'JetBrains Mono', monospace",
        zIndex: 100,
        filter: glitch ? "sepia(1.2) saturate(4) hue-rotate(-20deg) brightness(1.2)" : "none", // Fire glitch
        transition: "filter 0.05s",
        cursor: started ? "default" : "pointer",
      }}
    >
      {!started && (
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(circle at center, rgba(139, 0, 0, 0.1), transparent)",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexDirection: "column", zIndex: 10,
        }}>
          <div style={{
            padding: "20px 40px",
            border: "1px solid #ffd70033",
            background: "rgba(0, 0, 0, 0.8)",
            color: "#ffd700",
            fontSize: 12,
            letterSpacing: "0.5em",
            textAlign: "center",
            boxShadow: "0 0 30px rgba(255, 215, 0, 0.1)",
            animation: "pulse 2s infinite",
            fontFamily: "var(--font-royal-q)"
          }}>
            TAP TO INITIATE SOUL LINK
          </div>
        </div>
      )}

      <div style={{
        marginBottom: 80,
        textAlign: 'center',
        filter: "drop-shadow(0 0 40px #ffd70044)",
        opacity: started ? 1 : 0.2,
        transition: "opacity 0.8s",
      }}>
        <h1 style={{ 
          fontFamily: "var(--font-royal-q)", 
          fontSize: 8, 
          letterSpacing: "20px", 
          color: "#ffd700",
          opacity: 0.6
        }}>ANCIENT_TRIAL_GROUNDS</h1>
      </div>

      <div style={{
        width: 340, marginBottom: 20,
        opacity: (phase >= 2 && started) ? 1 : 0,
        transition: "opacity 0.4s",
      }}>
        <div style={{ height: 2, background: "#1a1a00", borderRadius: 1, overflow: "hidden", marginBottom: 12 }}>
          <div style={{ height: "100%", width: `${progress}%`, background: "#ffd700", transition: "width 0.25s ease" }} />
        </div>
        <div style={{ height: 120, overflow: "hidden" }}>
          {lines.map((l, i) => (
            <div key={i} style={{ fontSize: 10, color: "#ffd70088", marginBottom: 4 }}>
              <span style={{ color: "#ffd70044" }}>{">"} </span>{l}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
