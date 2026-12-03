"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * Optional, user-initiated ambient & hover harmonic micro-sound toggle
 * using Web Audio API oscillators (off by default, zero network audio files).
 */
export default function SoundToggle() {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    if (!enabled) {
      if (gainRef.current && ctxRef.current) {
        gainRef.current.gain.setTargetAtTime(0, ctxRef.current.currentTime, 0.08);
      }
      return;
    }

    const AudioCtx = window.AudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 110;
      gain.gain.value = 0;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      ctxRef.current = ctx;
      oscRef.current = osc;
      gainRef.current = gain;
    }

    const ctx = ctxRef.current;
    if (ctx.state === "suspended") {
      void ctx.resume();
    }
    if (gainRef.current) {
      gainRef.current.gain.setTargetAtTime(0.014, ctx.currentTime, 0.15);
    }

    const handleHover = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target?.closest("a, button, [role='tab']") || !ctxRef.current) return;
      const now = ctxRef.current.currentTime;
      const pingOsc = ctxRef.current.createOscillator();
      const pingGain = ctxRef.current.createGain();
      pingOsc.type = "triangle";
      pingOsc.frequency.setValueAtTime(520, now);
      pingOsc.frequency.exponentialRampToValueAtTime(760, now + 0.05);
      pingGain.gain.setValueAtTime(0.015, now);
      pingGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      pingOsc.connect(pingGain);
      pingGain.connect(ctxRef.current.destination);
      pingOsc.start(now);
      pingOsc.stop(now + 0.09);
    };

    document.addEventListener("mouseover", handleHover, { passive: true });
    return () => {
      document.removeEventListener("mouseover", handleHover);
    };
  }, [enabled]);

  useEffect(() => {
    return () => {
      oscRef.current?.stop();
      void ctxRef.current?.close();
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => setEnabled((prev) => !prev)}
      aria-pressed={enabled}
      aria-label={enabled ? "Mute ambient interface sound" : "Enable ambient interface sound"}
      className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/80 transition-colors hover:border-orange/50 hover:text-white"
    >
      {enabled ? (
        <Volume2 className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
      ) : (
        <VolumeX className="h-3.5 w-3.5 text-white/60" aria-hidden="true" />
      )}
      <span className="hidden xl:inline">{enabled ? "Sound On" : "Sound"}</span>
    </button>
  );
}
