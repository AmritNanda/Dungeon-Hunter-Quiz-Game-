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

// --- DUNGEON AMBIENT & UI SOUNDS ---

let heartbeatInterval = null;

export function playDungeonTick(ctx) {
  if (!ctx) return;
  const now = ctx.currentTime;

  // Dark resonant click — like a bone snapping in a dungeon
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(800, now);
  osc.frequency.exponentialRampToValueAtTime(80, now + 0.06);
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.1, now + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.12);

  // Subtle metallic tail
  const ring = ctx.createOscillator();
  const ringG = ctx.createGain();
  ring.type = "sine";
  ring.frequency.setValueAtTime(2400, now + 0.02);
  ring.frequency.exponentialRampToValueAtTime(1200, now + 0.12);
  ringG.gain.setValueAtTime(0, now + 0.02);
  ringG.gain.linearRampToValueAtTime(0.03, now + 0.025);
  ringG.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
  ring.connect(ringG);
  ringG.connect(ctx.destination);
  ring.start(now + 0.02);
  ring.stop(now + 0.13);
}

export function playDungeonHeartbeat(ctx) {
  if (!ctx) return;
  stopDungeonHeartbeat();

  const beat = () => {
    const now = ctx.currentTime;
    // Double-pulse heartbeat (lub-dub)
    [0, 0.15].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(offset === 0 ? 45 : 38, now + offset);
      gain.gain.setValueAtTime(0, now + offset);
      gain.gain.linearRampToValueAtTime(offset === 0 ? 0.08 : 0.05, now + offset + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.25);
    });
  };

  beat();
  heartbeatInterval = setInterval(beat, 2000);
}

export function stopDungeonHeartbeat() {
  if (heartbeatInterval) {
    clearInterval(heartbeatInterval);
    heartbeatInterval = null;
  }
}

export function playRevealWhoosh(ctx) {
  if (!ctx) return;
  const now = ctx.currentTime;

  // Filtered noise sweep — cinematic whoosh
  const bufferSize = ctx.sampleRate * 0.5;
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1);
  }
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  const noiseG = ctx.createGain();
  noiseG.gain.setValueAtTime(0, now);
  noiseG.gain.linearRampToValueAtTime(0.06, now + 0.08);
  noiseG.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(200, now);
  filter.frequency.exponentialRampToValueAtTime(3000, now + 0.15);
  filter.frequency.exponentialRampToValueAtTime(500, now + 0.4);
  filter.Q.setValueAtTime(1, now);
  noise.connect(filter);
  filter.connect(noiseG);
  noiseG.connect(ctx.destination);
  noise.start(now);

  // Tonal underline — rising dark tone
  const osc = ctx.createOscillator();
  const oscG = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(80, now);
  osc.frequency.exponentialRampToValueAtTime(200, now + 0.3);
  oscG.gain.setValueAtTime(0, now);
  oscG.gain.linearRampToValueAtTime(0.05, now + 0.05);
  oscG.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
  osc.connect(oscG);
  oscG.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.45);
}

// --- DUNGEON-SPECIFIC SOUND EFFECTS ---

export function playDungeonCorrect(ctx) {
  if (!ctx) return;
  const now = ctx.currentTime;

  // Dark Power Fifth (A2 + E3) — ominous success
  [110, 164.81].forEach((f, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(f, now);
    osc.frequency.exponentialRampToValueAtTime(f * 1.02, now + 0.6);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.15, now + 0.03);
    gain.gain.setValueAtTime(0.15, now + 0.3);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(600, now);
    filter.frequency.linearRampToValueAtTime(1200, now + 0.2);
    filter.frequency.exponentialRampToValueAtTime(300, now + 0.9);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + i * 0.06);
    osc.stop(now + 1.0);
  });

  // Metallic harmonic ring — eerie confirmation chime
  const metal = ctx.createOscillator();
  const metalG = ctx.createGain();
  metal.type = "triangle";
  metal.frequency.setValueAtTime(1318.51, now + 0.15); // E6
  metal.frequency.exponentialRampToValueAtTime(659.25, now + 0.8);
  metalG.gain.setValueAtTime(0, now + 0.15);
  metalG.gain.linearRampToValueAtTime(0.07, now + 0.18);
  metalG.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
  metal.connect(metalG);
  metalG.connect(ctx.destination);
  metal.start(now + 0.15);
  metal.stop(now + 0.85);

  // Sub impact thud
  const sub = ctx.createOscillator();
  const subG = ctx.createGain();
  sub.type = "sine";
  sub.frequency.setValueAtTime(55, now);
  sub.frequency.exponentialRampToValueAtTime(30, now + 0.4);
  subG.gain.setValueAtTime(0.25, now);
  subG.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
  sub.connect(subG);
  subG.connect(ctx.destination);
  sub.start(now);
  sub.stop(now + 0.45);
}

export function playDungeonWrong(ctx) {
  if (!ctx) return;
  const now = ctx.currentTime;

  // Tritone rumble (A2 + Eb3) — the devil's interval
  [110, 155.56].forEach((f, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(f, now);
    osc.frequency.exponentialRampToValueAtTime(f * 0.5, now + 0.8);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(500, now);
    filter.frequency.exponentialRampToValueAtTime(80, now + 0.7);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + i * 0.03);
    osc.stop(now + 0.85);
  });

  // Harsh noise burst — bone-crunch impact
  const bufferSize = ctx.sampleRate * 0.3;
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 3);
  }
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  const noiseG = ctx.createGain();
  noiseG.gain.setValueAtTime(0.12, now);
  noiseG.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = "bandpass";
  noiseFilter.frequency.setValueAtTime(400, now);
  noiseFilter.Q.setValueAtTime(2, now);
  noise.connect(noiseFilter);
  noiseFilter.connect(noiseG);
  noiseG.connect(ctx.destination);
  noise.start(now);

  // Descending doom tone
  const doom = ctx.createOscillator();
  const doomG = ctx.createGain();
  doom.type = "square";
  doom.frequency.setValueAtTime(220, now + 0.1);
  doom.frequency.setValueAtTime(110, now + 0.2);
  doom.frequency.setValueAtTime(55, now + 0.35);
  doomG.gain.setValueAtTime(0.08, now + 0.1);
  doomG.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
  const doomFilter = ctx.createBiquadFilter();
  doomFilter.type = "lowpass";
  doomFilter.frequency.setValueAtTime(300, now + 0.1);
  doom.connect(doomFilter);
  doomFilter.connect(doomG);
  doomG.connect(ctx.destination);
  doom.start(now + 0.1);
  doom.stop(now + 0.55);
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

