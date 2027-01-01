import { useCallback, useEffect, useRef } from 'react';
import { INVITATION_COPY } from '@/content/storyConfig';
import { useExperience } from '@/context/ExperienceContext';

/**
 * Explicit user-controlled ambient audio hook.
 * Never autoplays. Attempts to play a supplied audio file at
 * `/assets/audio/ambient.mp3` when toggled on, and falls back gracefully to a
 * subtle warm Web Audio harmonic pad if no external file is present yet.
 */
export function useAmbientAudio() {
  const { audioEnabled, toggleAudio } = useExperience();
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const oscNodesRef = useRef<OscillatorNode[]>([]);
  const usingSynthRef = useRef(false);

  const stopSynth = useCallback(() => {
    const ctx = audioCtxRef.current;
    const gain = gainNodeRef.current;
    if (ctx && gain) {
      const now = ctx.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(gain.gain.value, now);
      gain.gain.linearRampToValueAtTime(0.0001, now + 0.4);
    }
    window.setTimeout(() => {
      for (const osc of oscNodesRef.current) {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // ignore already-stopped oscillators
        }
      }
      oscNodesRef.current = [];
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close();
      }
      audioCtxRef.current = null;
      gainNodeRef.current = null;
      usingSynthRef.current = false;
    }, 450);
  }, []);

  const startWarmFallbackPad = useCallback(() => {
    if (typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    filter.type = 'lowpass';
    filter.frequency.value = 420;
    filter.Q.value = 0.7;

    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.032, ctx.currentTime + 1.4);

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Soft warm Fmaj7-inspired harmonic intervals
    const frequencies = [174.61, 220.0, 261.63, 329.63];
    const oscs = frequencies.map((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      osc.detune.value = (idx - 1.5) * 3;
      osc.connect(filter);
      osc.start();
      return osc;
    });

    audioCtxRef.current = ctx;
    gainNodeRef.current = masterGain;
    oscNodesRef.current = oscs;
    usingSynthRef.current = true;
  }, []);

  useEffect(() => {
    if (!audioEnabled) {
      if (audioElRef.current) {
        audioElRef.current.pause();
      }
      if (usingSynthRef.current) {
        stopSynth();
      }
      return;
    }

    let cancelled = false;

    const play = async () => {
      try {
        if (!audioElRef.current) {
          const el = new Audio(INVITATION_COPY.ambientAudioSrc);
          el.loop = true;
          el.volume = 0.28;
          audioElRef.current = el;
        }
        await audioElRef.current.play();
      } catch {
        if (!cancelled) {
          startWarmFallbackPad();
        }
      }
    };

    void play();

    return () => {
      cancelled = true;
    };
  }, [audioEnabled, startWarmFallbackPad, stopSynth]);

  useEffect(() => {
    return () => {
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current = null;
      }
      if (usingSynthRef.current) {
        stopSynth();
      }
    };
  }, [stopSynth]);

  return {
    audioEnabled,
    toggleAudio,
  };
}
