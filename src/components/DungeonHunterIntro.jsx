import { useState, useEffect } from 'react';
import dungeonHunterPng from '../assets/generated/dungeon_hunter_text.png';
import bloodiedSpearPng from '../assets/generated/bloodied_spear.png';

/**
 * The Hunter's Gate Intro Sequence
 * - Gold letters drop
 * - Spear pierces through
 * - Blood drips from tip
 */
export default function DungeonHunterIntro({ onStart }) {
  const [shaking, setShaking] = useState(false);
  const [bloodDrops, setBloodDrops] = useState([]);

  useEffect(() => {
    // Impact Event: Trigger shake when spear hits (approx 1.8s)
    const shakeTimer = setTimeout(() => {
      setShaking(true);
      setTimeout(() => setShaking(false), 200);
    }, 1800);

    // Blood Drip Loop: Persistent dripping from spear tip
    const dripInterval = setInterval(() => {
      setBloodDrops(prev => [
        ...prev.slice(-10), // Keep only recent drops
        { id: Math.random(), left: 45 + Math.random() * 2 }
      ]);
    }, 400);

    // Auto-advance to next screen after the cinematic
    const finishTimer = setTimeout(() => {
      onStart();
    }, 5000);

    return () => {
      clearTimeout(shakeTimer);
      clearInterval(dripInterval);
      clearTimeout(finishTimer);
    };
  }, [onStart]);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#000",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      overflow: "hidden", position: "relative",
      animation: shaking ? "screenShake 0.2s infinite" : "none"
    }}>
      {/* Cinematic Fog / Dust Effect */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(circle at 50% 50%, rgba(20,10,5,0.4) 0%, transparent 70%)",
        pointerEvents: "none", zIndex: 1
      }} />

      {/* Gold Text: Dropping from top */}
      <img 
        src={dungeonHunterPng} 
        alt="DUNGEON HUNTER"
        style={{
          width: "min(90vw, 800px)",
          animation: "dropIn 1.2s cubic-bezier(0.17, 0.67, 0.83, 1.2) forwards",
          zIndex: 2,
          filter: "drop-shadow(0 0 40px rgba(184, 134, 11, 0.3))"
        }}
      />

      {/* The Ancient Spear: Piercing through */}
      <div style={{
        position: "absolute",
        top: "55%", 
        left: "-50%", // Start off-screen left
        width: "120%",
        height: "auto",
        zIndex: 5,
        animation: "spearPierce 0.6s 1.5s cubic-bezier(0.6, -0.28, 0.73, 0.05) forwards",
        pointerEvents: "none"
      }}>
        <img 
          src={bloodiedSpearPng} 
          style={{ width: "100%", height: "auto", transform: "rotate(-10deg)" }}
        />
        
        {/* Blood Drops from Spear Tip */}
        {bloodDrops.map(drop => (
          <div 
            key={drop.id}
            style={{
              position: "absolute",
              top: "60%",
              left: `${drop.left}%`,
              width: 4, height: 8,
              background: "#8b0000",
              borderRadius: "50%",
              boxShadow: "0 0 10px #ff000088",
              animation: "bloodFall 1.2s ease-in forwards"
            }}
          />
        ))}
      </div>

      {/* Subtext: Synchronizing */}
      <div style={{
        marginTop: 100,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 12,
        color: "#b8860b66",
        letterSpacing: "12px",
        animation: "fadeIn 2s 3s forwards",
        opacity: 0,
        zIndex: 10
      }}>
        ESTABLISHING_HUNTER_SYNC // 0xFF
      </div>

      <style>{`
        @keyframes dropIn {
          0% { transform: translateY(-100vh) rotate(5deg); opacity: 0; }
          60% { transform: translateY(20px) rotate(-2deg); opacity: 1; }
          80% { transform: translateY(-10px) rotate(1deg); }
          100% { transform: translateY(0) rotate(0); opacity: 1; }
        }

        @keyframes spearPierce {
          0% { left: -100%; opacity: 0; }
          100% { left: -10%; opacity: 1; }
        }

        @keyframes screenShake {
          0% { transform: translate(2px, 2px); }
          25% { transform: translate(-2px, -2px); }
          50% { transform: translate(2px, -2px); }
          75% { transform: translate(-2px, 2px); }
          100% { transform: translate(0,0); }
        }

        @keyframes bloodFall {
          0% { transform: translateY(0) scale(1); opacity: 1; }
          100% { transform: translateY(300px) scale(0.5); opacity: 0; }
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
