'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

const TRACK = {
  title: 'Sebelah Mata',
  artist: 'Efek Rumah Kaca',
  cover: '/assets/music/sebelah-mata-cover.jpg',
  src: '/api/track',
};

type AudioCtor = typeof AudioContext;

function fmtTime(sec: number): string {
  if (!isFinite(sec) || sec <= 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function FloatingVinylPlayer() {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const discRef = useRef<HTMLDivElement | null>(null);
  const rotRef = useRef(0);
  const velRef = useRef(0);

  const ctxRef = useRef<AudioContext | null>(null);
  const bufferRef = useRef<AudioBuffer | null>(null);
  const loadPromiseRef = useRef<Promise<AudioBuffer | null> | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const offsetRef = useRef(0);
  const startedAtRef = useRef(0);
  const isPlayingRef = useRef(false);
  const userPausedRef = useRef(false);
  const disposedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const getOrCreateContext = useCallback((): AudioContext | null => {
    if (ctxRef.current) return ctxRef.current;
    const Ctor: AudioCtor | undefined =
      typeof window !== 'undefined'
        ? window.AudioContext ||
          (window as unknown as { webkitAudioContext?: AudioCtor })
            .webkitAudioContext
        : undefined;
    if (!Ctor) return null;
    const ctx = new Ctor();
    ctxRef.current = ctx;
    return ctx;
  }, []);

  const stopSource = useCallback((saveOffset: boolean) => {
    const source = sourceRef.current;
    if (source) {
      if (saveOffset && ctxRef.current && bufferRef.current?.duration) {
        const elapsed = ctxRef.current.currentTime - startedAtRef.current;
        offsetRef.current =
          (offsetRef.current + Math.max(0, elapsed)) % bufferRef.current.duration;
      }
      try {
        source.stop();
      } catch {
        /* already stopped */
      }
      try {
        source.disconnect();
      } catch {
        /* already disconnected */
      }
      sourceRef.current = null;
    }
  }, []);

  const startBufferSource = useCallback(
    (buf: AudioBuffer) => {
      const ctx = ctxRef.current;
      if (
        disposedRef.current ||
        !ctx ||
        ctx.state !== 'running' ||
        isPlayingRef.current ||
        userPausedRef.current
      ) {
        return false;
      }

      stopSource(false);
      const source = ctx.createBufferSource();
      source.buffer = buf;
      source.loop = true;
      source.connect(ctx.destination);

      const startOffset =
        buf.duration > 0 ? offsetRef.current % buf.duration : 0;
      startedAtRef.current = ctx.currentTime;
      source.start(0, startOffset);
      sourceRef.current = source;

      isPlayingRef.current = true;
      setIsPlaying(true);
      return true;
    },
    [stopSource]
  );

  const ensureAudioReady = useCallback(
    (signal?: AbortSignal): Promise<AudioBuffer | null> => {
      if (bufferRef.current) return Promise.resolve(bufferRef.current);
      if (loadPromiseRef.current) return loadPromiseRef.current;

      const promise = (async () => {
        try {
          const res = await fetch(TRACK.src, { signal, cache: 'force-cache' });
          if (!res.ok) return null;
          const payload = (await res.json()) as { audio?: string };
          if (!payload.audio || disposedRef.current) return null;

          const binStr = atob(payload.audio);
          const bytes = new Uint8Array(binStr.length);
          for (let i = 0; i < binStr.length; i++) {
            bytes[i] = binStr.charCodeAt(i);
          }

          const ctx = getOrCreateContext();
          if (!ctx || disposedRef.current) return null;

          const decoded = await ctx.decodeAudioData(bytes.buffer);
          if (disposedRef.current) return null;

          bufferRef.current = decoded;
          setDuration(decoded.duration);
          return decoded;
        } catch {
          return null;
        } finally {
          if (!bufferRef.current) loadPromiseRef.current = null;
        }
      })();

      loadPromiseRef.current = promise;
      return promise;
    },
    [getOrCreateContext]
  );

  const pausePlayback = useCallback(() => {
    userPausedRef.current = true;
    stopSource(true);
    isPlayingRef.current = false;
    setIsPlaying(false);
    setCurrentTime(offsetRef.current);
  }, [stopSource]);

  const startFromUserAction = useCallback(async () => {
    const ctx = getOrCreateContext();
    if (!ctx) return;

    // Trigger resume synchronously inside the user gesture before any await
    const resumePromise =
      ctx.state === 'suspended'
        ? ctx.resume().catch(() => {})
        : Promise.resolve();

    const buf = bufferRef.current ?? (await ensureAudioReady());
    await resumePromise;

    if (buf && !userPausedRef.current && !isPlayingRef.current) {
      startBufferSource(buf);
    }
  }, [ensureAudioReady, getOrCreateContext, startBufferSource]);

  const togglePlayback = useCallback(() => {
    if (isPlayingRef.current) {
      pausePlayback();
      return;
    }
    userPausedRef.current = false;
    void startFromUserAction();
  }, [pausePlayback, startFromUserAction]);

  // Fetch + decode JSON base64 payload in-memory (impossible for IDM/downloaders to intercept) and auto-play
  useEffect(() => {
    disposedRef.current = false;
    const controller = new AbortController();

    const removeGestureListeners = () => {
      window.removeEventListener('pointerdown', onFirstGesture, true);
      window.removeEventListener('keydown', onFirstGesture, true);
    };

    const onFirstGesture = (e: Event) => {
      // Let direct clicks on the vinyl button be handled solely by togglePlayback
      if (e.target instanceof Element && buttonRef.current?.contains(e.target)) {
        return;
      }
      if (userPausedRef.current || isPlayingRef.current) {
        removeGestureListeners();
        return;
      }
      removeGestureListeners();
      void startFromUserAction();
    };

    // Always arm first-gesture unlock synchronously so await ctx.resume() can never block it
    window.addEventListener('pointerdown', onFirstGesture, {
      capture: true,
      passive: true,
    });
    window.addEventListener('keydown', onFirstGesture, {
      capture: true,
      passive: true,
    });

    void ensureAudioReady(controller.signal).then((buf) => {
      if (!buf || disposedRef.current || userPausedRef.current || isPlayingRef.current) {
        return;
      }
      const ctx = getOrCreateContext();
      if (!ctx) return;

      if (ctx.state === 'running') {
        if (startBufferSource(buf)) removeGestureListeners();
        return;
      }

      // Non-blocking autoplay attempt for browsers that allow sound without gesture
      ctx
        .resume()
        .then(() => {
          if (
            !disposedRef.current &&
            !userPausedRef.current &&
            !isPlayingRef.current &&
            ctx.state === 'running'
          ) {
            if (startBufferSource(buf)) removeGestureListeners();
          }
        })
        .catch(() => {});
    });

    return () => {
      disposedRef.current = true;
      removeGestureListeners();
      controller.abort();
      stopSource(false);
      isPlayingRef.current = false;
      ctxRef.current?.close().catch(() => {});
      ctxRef.current = null;
      bufferRef.current = null;
      loadPromiseRef.current = null;
    };
  }, [
    ensureAudioReady,
    getOrCreateContext,
    startBufferSource,
    startFromUserAction,
    stopSource,
  ]);

  // Update elapsed progress while playing
  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      const ctx = ctxRef.current;
      const dur = bufferRef.current?.duration ?? 0;
      if (!ctx || dur <= 0) return;
      const elapsed =
        (offsetRef.current + Math.max(0, ctx.currentTime - startedAtRef.current)) %
        dur;
      setCurrentTime(elapsed);
    }, 250);
    return () => clearInterval(id);
  }, [isPlaying]);

  // Smooth inertial vinyl spin while playing or coasting to a stop
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const tick = () => {
      if (isPlaying) {
        velRef.current += (0.72 - velRef.current) * 0.14;
      } else {
        velRef.current *= 0.93;
        if (velRef.current < 0.005) velRef.current = 0;
      }

      if (velRef.current > 0 && discRef.current) {
        rotRef.current = (rotRef.current + velRef.current) % 360;
        discRef.current.style.transform = `rotate(${rotRef.current.toFixed(2)}deg)`;
      }

      if (isPlaying || velRef.current > 0) {
        rafId = requestAnimationFrame(tick);
      }
    };

    if (isPlaying || velRef.current > 0) {
      rafId = requestAnimationFrame(tick);
    }

    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const pct = duration > 0 ? Math.min(1, currentTime / duration) : 0;
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - pct);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2.5">
      {/* Compact hover track label */}
      <div className="group relative flex items-center">
        <div
          aria-hidden="true"
          className="hidden sm:flex items-center gap-2 mr-2.5 px-3 py-1.5 rounded-full border border-black/10 dark:border-white/15 bg-white/85 dark:bg-[#111116]/90 backdrop-blur-md shadow-lg text-xs transition-all duration-300 pointer-events-none select-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isPlaying
                ? 'bg-emerald-500 animate-pulse'
                : 'bg-neutral-400 dark:bg-neutral-500'
            }`}
          />
          <span className="font-medium text-neutral-900 dark:text-neutral-100 whitespace-nowrap">
            {TRACK.title}
          </span>
          <span className="text-neutral-400 dark:text-neutral-500 font-mono text-[10px]">
            {fmtTime(currentTime)}/{fmtTime(duration)}
          </span>
        </div>

        {/* Spinning Vinyl Button */}
        <button
          ref={buttonRef}
          type="button"
          onClick={togglePlayback}
          aria-label={
            isPlaying
              ? `Jeda ${TRACK.title} — ${TRACK.artist}`
              : `Putar ${TRACK.title} — ${TRACK.artist}`
          }
          title={`${TRACK.title} — ${TRACK.artist}`}
          className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 transition-transform duration-200 hover:scale-105 active:scale-95 shadow-[0_12px_30px_rgba(0,0,0,0.28)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.75)]"
        >
          {/* Outer progress arc */}
          <svg
            viewBox="0 0 72 72"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none z-20"
          >
            <circle
              cx="36"
              cy="36"
              r={radius}
              fill="none"
              strokeWidth="2"
              className="stroke-black/15 dark:stroke-white/15"
            />
            <circle
              cx="36"
              cy="36"
              r={radius}
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="stroke-neutral-950 dark:stroke-white transition-[stroke-dashoffset] duration-150 ease-linear"
            />
          </svg>

          {/* Matte dark vinyl disc bezel + spinning cover label */}
          <div className="w-full h-full rounded-full p-[3px] bg-neutral-950 border border-white/15 overflow-hidden">
            <div
              ref={discRef}
              className="relative w-full h-full rounded-full overflow-hidden will-change-transform bg-black"
            >
              <img
                src={TRACK.cover}
                alt={`${TRACK.title} — ${TRACK.artist}`}
                className="w-full h-full object-cover select-none"
                draggable={false}
              />
              {/* Subtle vinyl groove rings */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full pointer-events-none opacity-45"
                style={{
                  background:
                    'repeating-radial-gradient(circle at center, transparent 0, transparent 4px, rgba(255,255,255,0.09) 4.5px, transparent 5px)',
                }}
              />
            </div>
          </div>

          {/* Center spindle hub with Play / Pause indicator */}
          <span
            aria-hidden="true"
            className={`absolute inset-0 m-auto z-10 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center backdrop-blur-md border border-white/40 shadow-inner transition-all duration-200 ${
              isPlaying
                ? 'bg-black/45 text-white opacity-75 group-hover:opacity-100'
                : 'bg-black/70 text-white opacity-95'
            }`}
          >
            {isPlaying ? (
              <Pause className="w-3 h-3 fill-current" />
            ) : (
              <Play className="w-3 h-3 fill-current translate-x-[0.5px]" />
            )}
          </span>
        </button>
      </div>
    </div>
  );
}
