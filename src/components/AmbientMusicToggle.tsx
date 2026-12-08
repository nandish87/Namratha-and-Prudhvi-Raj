import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

/**
 * Generates a gentle, serene Indian classical tanpura/harp-inspired ambient drone & chime
 * purely with the Web Audio API so it works offline without broken external audio URLs.
 */
export const AmbientMusicToggle: React.FC = () => {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<number | null>(null);

  const stopAudio = () => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
    }
    setPlaying(false);
  };

  const startAudio = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      ctxRef.current = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.08;
      masterGain.connect(ctx.destination);

      // Soft warm tanpura drone (Sa - Pa)
      const droneFreqs = [146.83, 220.0, 293.66]; // D3, A3, D4
      droneFreqs.forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.value = 0.18;
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start();
      });

      // Gentle pentatonic chime notes (Raga Bhupali / Mohanam feel)
      const notes = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33];
      let step = 0;

      const playChime = () => {
        if (ctx.state === 'suspended') return;
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = notes[step % notes.length];
        step += Math.floor(Math.random() * 2) + 1;

        const now = ctx.currentTime;
        env.gain.setValueAtTime(0.001, now);
        env.gain.exponentialRampToValueAtTime(0.24, now + 0.12);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

        osc.connect(env);
        env.connect(masterGain);
        osc.start(now);
        osc.stop(now + 2.7);
      };

      playChime();
      intervalRef.current = window.setInterval(playChime, 2400);
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
      if (ctxRef.current) ctxRef.current.close().catch(() => {});
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => (playing ? stopAudio() : startAudio())}
      title={playing ? 'Mute auspicious music' : 'Play auspicious music'}
      aria-label={playing ? 'Mute auspicious music' : 'Play auspicious music'}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-[#C49A45]/60 bg-[#FAF6EF]/90 px-3.5 py-2.5 text-[#5A1E2B] shadow-[0_8px_24px_rgba(90,30,43,0.18)] backdrop-blur-md transition hover:scale-105 hover:bg-white cursor-pointer"
    >
      {playing ? (
        <>
          <Volume2 className="h-4 w-4 text-[#8F6A24]" />
          <span className="hidden sm:inline font-display text-[10px] tracking-[0.18em] uppercase">
            Playing
          </span>
        </>
      ) : (
        <>
          <VolumeX className="h-4 w-4 text-[#7A2838]" />
          <span className="hidden sm:inline font-display text-[10px] tracking-[0.18em] uppercase">
            Music
          </span>
        </>
      )}
    </button>
  );
};
