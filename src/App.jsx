import { useState, useRef, useCallback } from "react";
import LoadingScreen from "./components/LoadingScreen";
import SplashScreen from "./components/SplashScreen";
import QuizScreen from "./components/QuizScreen";
import ResultsScreen from "./components/ResultsScreen";
import RulesScreen from "./components/RulesScreen";
import DungeonEntryScreen from "./components/DungeonEntryScreen";
import ErrorBoundary from "./components/ErrorBoundary";
import { stopMusic, stopDungeonMusic, startDungeonMusic, playPhaseMusic, playDeclineMusic, toggleMusicMuted } from "./utils/audio";

export default function App() {
  const [screen, setScreen] = useState("loading");
  const [result, setResult] = useState(null);
  const [isMuted, setIsMuted] = useState(false);
  
  const audioRef = useRef(null);
  const musicRef = useRef(null);

  const initAudio = useCallback(() => {
    if (!audioRef.current) {
      try {
        audioRef.current = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e) {
        console.error("Audio detection error:", e);
      }
    }
  }, []);

  const handleToggleMute = useCallback(() => {
    setIsMuted(toggleMusicMuted());
  }, []);

  const handleStart = useCallback(() => {
    initAudio();
    playPhaseMusic(0);
    setScreen("rules");
  }, [initAudio]);

  const handleBeginEvaluation = useCallback(() => {
    setScreen("quiz");
  }, []);

  const handleFinish = useCallback((score, scores, finalQIdx) => {
    // Special case: Node 40 completed
    if (finalQIdx === 40 && screen !== "dungeon_quiz") {
      setResult({ score, scores }); // Store current progress
      setScreen("dungeon_entry");
      return;
    }
    
    stopMusic();
    stopDungeonMusic();
    if (musicRef.current) clearTimeout(musicRef.current);
    
    if (screen === "dungeon_quiz" && score <= 100) {
      playDeclineMusic();
    }

    setResult({ score, scores });
    setScreen("results");
  }, [screen]);

  const handleEnterDungeon = useCallback(() => {
    stopMusic();
    if (musicRef.current) clearTimeout(musicRef.current);
    startDungeonMusic();
    setScreen("dungeon_quiz");
  }, []);

  const handleDeclineDungeon = useCallback(() => {
    stopMusic();
    stopDungeonMusic();
    if (musicRef.current) clearTimeout(musicRef.current);
    playDeclineMusic();
    setScreen("results");
  }, []);

  const handleRestart = useCallback(() => {
    stopMusic();
    stopDungeonMusic();
    if (musicRef.current) clearTimeout(musicRef.current);
    setResult(null);
    setScreen("splash");
  }, []);

  return (
    <>
      <div style={{
        position: "fixed", inset: 0,
        zIndex: screen === "loading" ? 200 : -1,
        opacity: screen === "loading" ? 1 : 0,
        pointerEvents: screen === "loading" ? "all" : "none",
        transition: "opacity 0.6s ease",
      }}>
        {screen === "loading" && <LoadingScreen onDone={() => setScreen("splash")} />}
      </div>

      <div style={{
        position: "fixed", inset: 0,
        opacity: screen === "splash" ? 1 : 0,
        pointerEvents: screen === "splash" ? "all" : "none",
        zIndex: screen === "splash" ? 10 : 0,
        transition: "opacity 0.6s ease",
      }}>
        {screen === "splash" && (
          <button 
            style={{ position: 'fixed', top: 10, left: 10, zIndex: 99999, padding: '10px', background: 'red', color: 'white' }}
            onClick={() => setScreen("dungeon_entry")}
          >
            DEV: GOTO DUNGEON
          </button>
        )}
        {screen === "splash" && <SplashScreen onStart={handleStart} />}
      </div>

      <div style={{
        position: "fixed", inset: 0,
        opacity: screen === "rules" ? 1 : 0,
        pointerEvents: screen === "rules" ? "all" : "none",
        zIndex: screen === "rules" ? 10 : 0,
        transition: "opacity 0.6s ease",
      }}>
        {screen === "rules" && <RulesScreen onBegin={handleBeginEvaluation} />}
      </div>

      <div style={{
        position: "fixed", inset: 0,
        opacity: screen === "quiz" ? 1 : 0,
        pointerEvents: screen === "quiz" ? "all" : "none",
        zIndex: screen === "quiz" ? 10 : 0,
        transition: "opacity 0.6s ease",
      }}>
        {screen === "quiz" && (
          <QuizScreen onFinish={handleFinish} audioCtx={audioRef.current} />
        )}
      </div>

      <div style={{
        position: "fixed", inset: 0,
        opacity: (screen === "dungeon_entry" || screen === "dungeon_quiz") ? 1 : 0,
        pointerEvents: (screen === "dungeon_entry" || screen === "dungeon_quiz") ? "all" : "none",
        zIndex: (screen === "dungeon_entry" || screen === "dungeon_quiz") ? 15 : 0,
        transition: "opacity 0.6s ease",
      }}>
        {screen === "dungeon_entry" && (
          <ErrorBoundary>
            <DungeonEntryScreen onEnter={handleEnterDungeon} onDecline={handleDeclineDungeon} />
          </ErrorBoundary>
        )}
        {screen === "dungeon_quiz" && (
          <QuizScreen 
            onFinish={handleFinish} 
            audioCtx={audioRef.current} 
            isDungeon={true} 
            initialScore={result?.score || 0}
            initialScores={result?.scores || []}
            initialQIdx={40}
          />
        )}
      </div>

      <div style={{
        position: "fixed", inset: 0,
        opacity: screen === "results" ? 1 : 0,
        pointerEvents: screen === "results" ? "all" : "none",
        zIndex: screen === "results" ? 10 : 0,
        transition: "opacity 0.6s ease",
      }}>
        {screen === "results" && result && (
          <ResultsScreen score={result.score} scores={result.scores} onRestart={handleRestart} />
        )}
      </div>

      {screen !== "loading" && screen !== "splash" && (
        <button 
          onClick={handleToggleMute}
          style={{
            position: "fixed", bottom: "2rem", right: "2rem", zIndex: 9999,
            background: "rgba(0,0,0,0.8)", border: "1px solid #ffd70044",
            color: "#ffd700", padding: "0.8rem 1.2rem", borderRadius: "4px",
            fontFamily: "var(--font-royal-q)", fontSize: "0.9rem", cursor: "pointer",
            backdropFilter: "blur(8px)", transition: "all 0.3s ease",
            textTransform: "uppercase", letterSpacing: "2px",
            boxShadow: "0 0 20px rgba(0,0,0,0.5)"
          }}
        >
          {isMuted ? "🔇 UNMUTE" : "🔊 MUTE MUSIC"}
        </button>
      )}
    </>
  );
}
