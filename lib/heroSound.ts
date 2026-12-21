/**
 * Procedural Web Audio synthesis tailored for the desktop opening sequence:
 * - playHeroSmokeSound(): ~2.7s multi-layer atmospheric mist swell + warm low resonance
 *   + delicate golden chime synced with "BYZID APPARELS PVT LTD" & "Since 1995".
 * - playHeroUnfoldSound(): ~0.55s crisp silk-loom air sweep as the hero unfolds on scroll.
 *
 * Zero external audio assets required; handles Chromium autoplay suspension gracefully.
 */

let sharedCtx: AudioContext | null = null;
let pendingUnlockCleanup: (() => void) | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (sharedCtx && sharedCtx.state !== "closed") return sharedCtx;

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;

  sharedCtx = new AudioCtx();
  return sharedCtx;
}

function createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  // Soft pink-ish filtered noise for natural breath/smoke texture
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99765 * b0 + white * 0.099046;
    b1 = 0.963 * b1 + white * 0.2965164;
    b2 = 0.57 * b2 + white * 1.0526913;
    data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.14;
  }

  return buffer;
}

function scheduleSmokeTitleSynthesis(ctx: AudioContext): () => void {
  const now = ctx.currentTime + 0.02;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.linearRampToValueAtTime(0.42, now + 0.18);
  master.gain.setValueAtTime(0.42, now + 2.1);
  master.gain.exponentialRampToValueAtTime(0.0001, now + 2.95);
  master.connect(ctx.destination);

  // 1) Soft atmospheric smoke swell (0.0s -> 2.1s)
  const noiseSrc = ctx.createBufferSource();
  noiseSrc.buffer = createNoiseBuffer(ctx, 2.3);
  const smokeFilter = ctx.createBiquadFilter();
  smokeFilter.type = "bandpass";
  smokeFilter.Q.setValueAtTime(1.3, now);
  smokeFilter.frequency.setValueAtTime(170, now);
  smokeFilter.frequency.exponentialRampToValueAtTime(920, now + 0.95);
  smokeFilter.frequency.exponentialRampToValueAtTime(280, now + 2.15);

  const smokeGain = ctx.createGain();
  smokeGain.gain.setValueAtTime(0.0001, now);
  smokeGain.gain.linearRampToValueAtTime(0.32, now + 0.55);
  smokeGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

  noiseSrc.connect(smokeFilter);
  smokeFilter.connect(smokeGain);
  smokeGain.connect(master);
  noiseSrc.start(now);
  noiseSrc.stop(now + 2.25);

  // 2) Warm architectural bass/fifth resonance (0.2s -> 2.5s)
  const padFilter = ctx.createBiquadFilter();
  padFilter.type = "lowpass";
  padFilter.frequency.setValueAtTime(520, now);
  padFilter.connect(master);

  const warmVoices: { freq: number; gain: number; type: OscillatorType }[] = [
    { freq: 73.42, gain: 0.16, type: "sine" }, // D2
    { freq: 110.0, gain: 0.11, type: "triangle" }, // A2
    { freq: 146.83, gain: 0.08, type: "sine" }, // D3
  ];

  const oscs: OscillatorNode[] = [];
  warmVoices.forEach(({ freq, gain, type }) => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq * 0.985, now + 0.15);
    osc.frequency.exponentialRampToValueAtTime(freq, now + 0.95);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now + 0.15);
    g.gain.linearRampToValueAtTime(gain, now + 1.05);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 2.65);

    osc.connect(g);
    g.connect(padFilter);
    osc.start(now + 0.15);
    osc.stop(now + 2.7);
    oscs.push(osc);
  });

  // 3) Subtle golden shimmer chime on "Since 1995" calligraphy stroke (~1.15s)
  const chimeStart = now + 1.12;
  const chimeNotes: { freq: number; peak: number; delay: number }[] = [
    { freq: 440.0, peak: 0.055, delay: 0 }, // A4
    { freq: 659.25, peak: 0.04, delay: 0.14 }, // E5
  ];

  chimeNotes.forEach(({ freq, peak, delay }) => {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, chimeStart + delay);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, chimeStart + delay);
    g.gain.linearRampToValueAtTime(peak, chimeStart + delay + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, chimeStart + delay + 1.45);

    osc.connect(g);
    g.connect(master);
    osc.start(chimeStart + delay);
    osc.stop(chimeStart + delay + 1.5);
    oscs.push(osc);
  });

  return () => {
    try {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.04);
      noiseSrc.stop(ctx.currentTime + 0.12);
      oscs.forEach((o) => {
        try {
          o.stop(ctx.currentTime + 0.12);
        } catch {
          // Ignore already stopped oscillator
        }
      });
    } catch {
      // Safe cleanup ignore
    }
  };
}

/**
 * Plays the opening smoke + harmonic chime synced with HeroSeamPlaque.
 * If browser autoplay blocks immediate audio before user gesture, arms a
 * one-time unlock listener on the first pointer/key interaction.
 */
export function playHeroSmokeSound(): () => void {
  const ctx = getAudioContext();
  if (!ctx) return () => {};

  let cancelled = false;
  let stopAudio: (() => void) | null = null;

  const triggerNow = () => {
    if (cancelled) return;
    stopAudio?.();
    stopAudio = scheduleSmokeTitleSynthesis(ctx);
  };

  if (ctx.state === "running") {
    triggerNow();
  } else {
    ctx
      .resume()
      .then(() => {
        if (!cancelled && ctx.state === "running") {
          triggerNow();
        }
      })
      .catch(() => {});

    pendingUnlockCleanup?.();
    const unlockAndPlay = () => {
      pendingUnlockCleanup?.();
      pendingUnlockCleanup = null;
      ctx
        .resume()
        .then(() => {
          if (!cancelled && ctx.state === "running" && window.scrollY < 40) {
            triggerNow();
          }
        })
        .catch(() => {});
    };

    const events: (keyof WindowEventMap)[] = [
      "pointerdown",
      "keydown",
      "touchstart",
    ];
    events.forEach((evt) =>
      window.addEventListener(evt, unlockAndPlay, {
        once: true,
        capture: true,
        passive: true,
      })
    );
    pendingUnlockCleanup = () => {
      events.forEach((evt) =>
        window.removeEventListener(evt, unlockAndPlay, { capture: true })
      );
    };
  }

  return () => {
    cancelled = true;
    stopAudio?.();
    pendingUnlockCleanup?.();
    pendingUnlockCleanup = null;
  };
}

/**
 * Subtle tactile silk-loom air whoosh triggered when the Hero begins unfolding on scroll.
 */
export function playHeroUnfoldSound(): void {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== "running") return;

  const now = ctx.currentTime + 0.01;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.linearRampToValueAtTime(0.22, now + 0.09);
  master.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);
  master.connect(ctx.destination);

  const noise = ctx.createBufferSource();
  noise.buffer = createNoiseBuffer(ctx, 0.7);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.setValueAtTime(1.8, now);
  filter.frequency.setValueAtTime(240, now);
  filter.frequency.exponentialRampToValueAtTime(1450, now + 0.28);
  filter.frequency.exponentialRampToValueAtTime(420, now + 0.6);

  noise.connect(filter);
  filter.connect(master);
  noise.start(now);
  noise.stop(now + 0.65);
}
