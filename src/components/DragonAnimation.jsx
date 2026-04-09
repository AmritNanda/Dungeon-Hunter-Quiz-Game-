import { useEffect, useState, useRef } from "react";
import dragonImg from "../assets/generated/dragon.png";

/**
 * DragonAnimation Component
 * - Roams randomly across the screen.
 * - Weaves through z-layers (Behind/Front).
 * - Periodically 'breathes fire'.
 */
export default function DragonAnimation() {
  const [pos, setPos] = useState({ x: -20, y: 20 });
  const [rotation, setRotation] = useState(0);
  const [isFront, setIsFront] = useState(false);
  const [isBreathing, setIsBreathing] = useState(false);
  const [flip, setFlip] = useState(false);

  useEffect(() => {
    // 1. Movement Interval
    const moveTimer = setInterval(() => {
      const nextX = Math.random() * 80 + 10; // 10% to 90%
      const nextY = Math.random() * 70 + 15; // 15% to 85%
      
      // Determine if we should flip horizontally based on direction
      setFlip(prev => nextX < pos.x);
      setPos({ x: nextX, y: nextY });

      // Subtle rotation change
      setRotation(Math.random() * 20 - 10);
    }, 4000);

    // 2. Depth Weaving Interval (Randomly go behind/front)
    const depthTimer = setInterval(() => {
      setIsFront(prev => !prev);
    }, 6500);

    // 3. Fire Breathing Interval
    const fireTimer = setInterval(() => {
      setIsBreathing(true);
      setTimeout(() => setIsBreathing(false), 2000);
    }, 12000);

    return () => {
      clearInterval(moveTimer);
      clearInterval(depthTimer);
      clearInterval(fireTimer);
    };
  }, [pos.x]);

  return (
    <div 
      className="dragon-wrapper"
      style={{
        position: "fixed",
        top: `${pos.y}vh`,
        left: `${pos.x}vw`,
        width: "40vw",
        height: "30vh",
        zIndex: isFront ? 50 : 2,
        pointerEvents: "none",
        transition: "all 4s cubic-bezier(0.4, 0, 0.2, 1)",
        transform: `translate(-50%, -50%) rotate(${rotation}deg) scaleX(${flip ? -1 : 1})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        filter: isBreathing ? "drop-shadow(0 0 40px #ff3300) brightness(1.5)" : "drop-shadow(0 0 10px #000)"
      }}
    >
      <img 
        src={dragonImg} 
        alt="Roaring Dragon" 
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          animation: isBreathing ? "dragon-roar 0.5s infinite" : "dragon-float 4s infinite alternate"
        }}
      />

      {/* Fire Breath Overlay Glow */}
      {isBreathing && (
        <div style={{
          position: "absolute",
          top: "40%",
          left: flip ? "10%" : "60%",
          width: "300px",
          height: "100px",
          background: "radial-gradient(ellipse at center, rgba(255,100,0,0.8) 0%, transparent 80%)",
          filter: "blur(20px)",
          animation: "fire-pulse 0.2s infinite",
          zIndex: -1
        }} />
      )}

      <style>{`
        @keyframes dragon-float {
          from { transform: translateY(-10px); }
          to { transform: translateY(10px); }
        }
        @keyframes dragon-roar {
          0%, 100% { transform: scale(1.0); }
          50% { transform: scale(1.05) rotate(2deg); }
        }
        @keyframes fire-pulse {
          0%, 100% { opacity: 0.7; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.5); }
        }
      `}</style>
    </div>
  );
}
