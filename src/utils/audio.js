import declineMusicAsset from '../assets/audio/sfx/music_after_level_20_and_user_does_not_ch00SE_SECRET_DUNGEON.wav';
import orchestralWinAsset from '../assets/audio/sfx/u_it78ck90s3-orchestral-win-331233.mp3';

// Phase-based music artifacts
import m0_24 from '../assets/audio/music/tiers/q1-25.mp3';
import m25_49 from '../assets/audio/music/tiers/q26-50.mp3';
import m50_74 from '../assets/audio/music/tiers/q51-75.mp3';
import m75_99 from '../assets/audio/music/tiers/q76-100.mp3';

const PHASE_MUSIC_ASSETS = [ m0_24, m25_49, m50_74, m75_99 ];

import dungeonMusicAsset from '../assets/audio/music/dungeon_theme.mp3';

const declineMusicAudio = typeof Audio !== 'undefined' ? new Audio(declineMusicAsset) : null;
const orchestralWinAudio = typeof Audio !== 'undefined' ? new Audio(orchestralWinAsset) : null;
let currentMusicSource = null;
let currentMusicIndex = -1;
let isMusicMuted = false;

export function toggleMusicMuted() {
  isMusicMuted = !isMusicMuted;
  if (currentMusicSource) {
    currentMusicSource.volume = isMusicMuted ? 0 : (currentMusicIndex === -99 ? 0.5 : 0.4);
  }
  if (declineMusicAudio) declineMusicAudio.volume = isMusicMuted ? 0 : 1;
  if (orchestralWinAudio) orchestralWinAudio.volume = isMusicMuted ? 0 : 1;
  return isMusicMuted;
}

export function playDeclineMusic() {
  if (!declineMusicAudio) return;
  declineMusicAudio.volume = isMusicMuted ? 0 : 1;
  declineMusicAudio.currentTime = 0;
  declineMusicAudio.play().catch(e => console.warn("Decline music play failed:", e));
}


export function playPhaseMusic(qIdx) {
  if (typeof Audio === 'undefined') return;
  
  let musicIndex = 0;
  if (qIdx >= 30) musicIndex = 3;
  else if (qIdx >= 20) musicIndex = 2;
  else if (qIdx >= 10) musicIndex = 1;
  
  // If we're already playing this track, don't restart it
  if (musicIndex === currentMusicIndex && currentMusicSource) return;
  
  // Stop current music
  if (currentMusicSource) {
    currentMusicSource.pause();
    currentMusicSource = null;
  }
  
  if (musicIndex >= 0 && musicIndex < PHASE_MUSIC_ASSETS.length && PHASE_MUSIC_ASSETS[musicIndex]) {
    currentMusicIndex = musicIndex;
    currentMusicSource = new Audio(PHASE_MUSIC_ASSETS[musicIndex]);
    currentMusicSource.loop = true;
    currentMusicSource.volume = isMusicMuted ? 0 : 0.4;
    currentMusicSource.play().catch(e => console.warn("Phase music play failed:", e));
  } else {
    currentMusicIndex = -1;
  }
}

export function startDungeonMusic() {
  if (typeof Audio === 'undefined' || !dungeonMusicAsset) return;
  if (currentMusicSource) currentMusicSource.pause();
  
  currentMusicSource = new Audio(dungeonMusicAsset);
  currentMusicSource.loop = true;
  currentMusicSource.volume = isMusicMuted ? 0 : 0.5;
  currentMusicSource.play().catch(e => console.warn("Dungeon music play failed:", e));
  currentMusicIndex = -99; // Arbitrary value to indicate dungeon music
}

export function stopDungeonMusic() {
  if (currentMusicSource) {
    currentMusicSource.pause();
    currentMusicSource = null;
    currentMusicIndex = -1;
  }
}

export function stopMusic() {
  if (currentMusicSource) {
    currentMusicSource.pause();
    currentMusicSource = null;
    currentMusicIndex = -1;
  }
}

export function playOrchestralWin() {
  if (!orchestralWinAudio) return;
  
  // Stop all other music tracks to prevent overlay during the Finale
  stopMusic();
  if (declineMusicAudio) {
    declineMusicAudio.pause();
    declineMusicAudio.currentTime = 0;
  }

  orchestralWinAudio.volume = isMusicMuted ? 0 : 1;
  orchestralWinAudio.currentTime = 0;
  orchestralWinAudio.play().catch(e => console.warn("Orchestral win play failed:", e));
}

export function playCorrect(ctx) {
  if (!ctx) return;
  const now = ctx.currentTime;
  
  // Shimmering Chord (E Major 7)
  [329.63, 415.30, 493.88, 659.25, 830.61].forEach((f, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = i % 2 === 0 ? "sine" : "triangle";
    osc.frequency.setValueAtTime(f, now + i * 0.05);
    osc.frequency.exponentialRampToValueAtTime(f * 1.5, now + i * 0.05 + 0.5);
    
    gain.gain.setValueAtTime(0, now + i * 0.05);
    gain.gain.linearRampToValueAtTime(0.12, now + i * 0.05 + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.05 + 0.8);
    
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(now + i * 0.05); osc.stop(now + i * 0.05 + 0.9);
  });

  // Success "Chime" High Tone
  const chime = ctx.createOscillator();
  const chimeG = ctx.createGain();
  chime.type = "sine";
  chime.frequency.setValueAtTime(2489.02, now + 0.2); // Eb7
  chimeG.gain.setValueAtTime(0, now + 0.2);
  chimeG.gain.linearRampToValueAtTime(0.08, now + 0.22);
  chimeG.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
  chime.connect(chimeG); chimeG.connect(ctx.destination);
  chime.start(now + 0.2); chime.stop(now + 0.6);
}

export function playWrong(ctx) {
  if (!ctx) return;
  const now = ctx.currentTime;

  // Sub-Bass Collapse
  const sub = ctx.createOscillator();
  const subG = ctx.createGain();
  sub.type = "sawtooth";
  sub.frequency.setValueAtTime(110, now);
  sub.frequency.exponentialRampToValueAtTime(27.5, now + 0.6); // A2 -> A0
  subG.gain.setValueAtTime(0.3, now);
  subG.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
  
  // Bit-Crush Distortion Filter
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(800, now);
  filter.frequency.exponentialRampToValueAtTime(100, now + 0.5);

  sub.connect(filter); filter.connect(subG); subG.connect(ctx.destination);
  sub.start(now); sub.stop(now + 0.6);

  // Digital Glitch Burst
  const glitch = ctx.createOscillator();
  const glitchG = ctx.createGain();
  glitch.type = "square";
  glitch.frequency.setValueAtTime(440, now);
  glitch.frequency.setValueAtTime(220, now + 0.1);
  glitch.frequency.setValueAtTime(880, now + 0.2);
  glitchG.gain.setValueAtTime(0.1, now);
  glitchG.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
  glitch.connect(glitchG); glitchG.connect(ctx.destination);
  glitch.start(now); glitch.stop(now + 0.3);
}

export function playTick(ctx) {
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  // Haptic Digital Click
  osc.type = "sine";
  osc.frequency.setValueAtTime(1800, now);
  osc.frequency.exponentialRampToValueAtTime(200, now + 0.05);
  
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.06, now + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
  
  osc.connect(gain); gain.connect(ctx.destination);
  osc.start(now); osc.stop(now + 0.1);
}

