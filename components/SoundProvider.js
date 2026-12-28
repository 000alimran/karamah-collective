'use client';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

// Every sound here is synthesised live with the Web Audio API: no recordings, no instruments.
// Ambient bed = soft wind + a distant stream + rare birdsong + a gentle wordless hum (a vowel-like voice drone).
// UI = soft "water drop" taps. Off by default. Always silent on the Janazah page.

const SoundContext = createContext({ enabled: false, silentPage: false, toggle: () => {} });
export const useSound = () => useContext(SoundContext);

function noiseBuffer(ctx, seconds = 4, brown = false) {
  const len = ctx.sampleRate * seconds;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    if (brown) {
      last = (last + 0.02 * w) / 1.02;
      d[i] = last * 3.5;
    } else d[i] = w;
  }
  return buf;
}

function buildEngine() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  const ambient = ctx.createGain();
  ambient.gain.value = 1;
  ambient.connect(master);

  // Wind: white noise through a slowly wandering band-pass
  const wind = ctx.createBufferSource();
  wind.buffer = noiseBuffer(ctx, 5);
  wind.loop = true;
  const windBp = ctx.createBiquadFilter();
  windBp.type = 'bandpass';
  windBp.frequency.value = 420;
  windBp.Q.value = 0.6;
  const windGain = ctx.createGain();
  windGain.gain.value = 0.05;
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.07;
  const lfoAmt = ctx.createGain();
  lfoAmt.gain.value = 220;
  lfo.connect(lfoAmt).connect(windBp.frequency);
  const lfo2 = ctx.createOscillator();
  lfo2.frequency.value = 0.11;
  const lfo2Amt = ctx.createGain();
  lfo2Amt.gain.value = 0.025;
  lfo2.connect(lfo2Amt).connect(windGain.gain);
  wind.connect(windBp).connect(windGain).connect(ambient);

  // Stream: brown noise, low-passed
  const stream = ctx.createBufferSource();
  stream.buffer = noiseBuffer(ctx, 6, true);
  stream.loop = true;
  const streamLp = ctx.createBiquadFilter();
  streamLp.type = 'lowpass';
  streamLp.frequency.value = 900;
  const streamHp = ctx.createBiquadFilter();
  streamHp.type = 'highpass';
  streamHp.frequency.value = 180;
  const streamGain = ctx.createGain();
  streamGain.gain.value = 0.06;
  stream.connect(streamLp).connect(streamHp).connect(streamGain).connect(ambient);

  // Hum: a wordless "ooo" voice drone. Sawtooth source shaped by vowel formants, with vibrato.
  const hum = ctx.createGain();
  hum.gain.value = 0;
  const humLp = ctx.createBiquadFilter();
  humLp.type = 'lowpass';
  humLp.frequency.value = 1100;
  hum.connect(humLp).connect(ambient);
  const voices = [146.83, 220].map((f, i) => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = f;
    const vib = ctx.createOscillator();
    vib.frequency.value = 4.6 + i * 0.4;
    const vibAmt = ctx.createGain();
    vibAmt.gain.value = 1.4;
    vib.connect(vibAmt).connect(osc.frequency);
    const g = ctx.createGain();
    g.gain.value = i === 0 ? 0.5 : 0.22;
    [
      [350, 10, 1],
      [640, 12, 0.45],
      [2400, 14, 0.08],
    ].forEach(([freq, q, amt]) => {
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = freq;
      bp.Q.value = q;
      const fg = ctx.createGain();
      fg.gain.value = amt;
      osc.connect(bp).connect(fg).connect(g);
    });
    g.connect(hum);
    osc.start();
    vib.start();
    return osc;
  });

  wind.start();
  stream.start();
  lfo.start();
  lfo2.start();

  let timers = [];
  const schedule = (fn, ms) => timers.push(setTimeout(fn, ms));

  const chirp = () => {
    const t = ctx.currentTime;
    const n = 2 + Math.floor(Math.random() * 3);
    const base = 2600 + Math.random() * 1400;
    for (let i = 0; i < n; i++) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      const s = t + i * 0.13;
      o.frequency.setValueAtTime(base, s);
      o.frequency.exponentialRampToValueAtTime(base * 1.45, s + 0.07);
      g.gain.setValueAtTime(0, s);
      g.gain.linearRampToValueAtTime(0.012, s + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, s + 0.1);
      o.connect(g).connect(ambient);
      o.start(s);
      o.stop(s + 0.12);
    }
    schedule(chirp, 5000 + Math.random() * 9000);
  };

  const breathe = () => {
    const t = ctx.currentTime;
    hum.gain.cancelScheduledValues(t);
    hum.gain.setValueAtTime(hum.gain.value, t);
    hum.gain.linearRampToValueAtTime(0.05, t + 6);
    hum.gain.linearRampToValueAtTime(0.05, t + 12);
    hum.gain.linearRampToValueAtTime(0, t + 18);
    schedule(breathe, 26000 + Math.random() * 10000);
  };

  return {
    ctx,
    start() {
      ctx.resume();
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.setValueAtTime(master.gain.value, t);
      master.gain.linearRampToValueAtTime(0.9, t + 2.5);
      timers.forEach(clearTimeout);
      timers = [];
      schedule(chirp, 2500);
      schedule(breathe, 1500);
    },
    stop() {
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.setValueAtTime(master.gain.value, t);
      master.gain.linearRampToValueAtTime(0, t + 0.8);
      timers.forEach(clearTimeout);
      timers = [];
    },
    tap(strong = false) {
      const t = ctx.currentTime;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      const f = strong ? 880 : 1320;
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 0.5, t + (strong ? 0.16 : 0.06));
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(strong ? 0.06 : 0.018, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + (strong ? 0.22 : 0.08));
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.25);
    },
    voices,
  };
}

export default function SoundProvider({ children }) {
  const [enabled, setEnabled] = useState(false);
  const engine = useRef(null);
  const pathname = usePathname();
  const silentPage = pathname?.startsWith('/programs/janazah');

  const active = enabled && !silentPage;

  useEffect(() => {
    const e = engine.current;
    if (!e) return;
    if (active) e.start();
    else e.stop();
  }, [active]);

  // Soft taps on links and buttons
  useEffect(() => {
    if (!active) return;
    let lastHover = null;
    const over = (ev) => {
      const el = ev.target.closest?.('a, button');
      if (el && el !== lastHover) {
        lastHover = el;
        engine.current?.tap(false);
      }
    };
    const down = (ev) => {
      if (ev.target.closest?.('a, button')) engine.current?.tap(true);
    };
    document.addEventListener('pointerover', over);
    document.addEventListener('pointerdown', down);
    return () => {
      document.removeEventListener('pointerover', over);
      document.removeEventListener('pointerdown', down);
    };
  }, [active]);

  const toggle = useCallback(() => {
    if (!engine.current) {
      try {
        engine.current = buildEngine();
      } catch {
        return;
      }
    }
    setEnabled((v) => !v);
  }, []);

  return <SoundContext.Provider value={{ enabled, silentPage, toggle }}>{children}</SoundContext.Provider>;
}
