import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { COMPARISON_CONTENT } from '../data/content';

type AudioMode = 'raw' | 'final';

function formatTime(seconds: number): string {
  const safeSec = Math.max(0, seconds);
  const mins = Math.floor(safeSec / 60);
  const secs = Math.floor(safeSec % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

const WAVE_BARS = Array.from({ length: 56 }, (_, i) => {
  const rawHeight = 16 + ((Math.sin(i * 1.7) + 1) * 14) + (i % 5 === 0 ? 18 : 0);
  const finalHeight = 26 + ((Math.sin(i * 0.65) + 1) * 28) + (Math.cos(i * 1.9) * 14);
  return {
    raw: Math.min(88, Math.max(14, Math.round(rawHeight))),
    final: Math.min(96, Math.max(20, Math.round(finalHeight))),
  };
});

export const SoundComparison: React.FC = () => {
  const { mediaConfig, states } = COMPARISON_CONTENT;
  const [mode, setMode] = useState<AudioMode>('final');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(COMPARISON_CONTENT.durationSeconds);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const rawAudioRef = useRef<HTMLAudioElement | null>(null);
  const finalAudioRef = useRef<HTMLAudioElement | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const rawGainRef = useRef<GainNode | null>(null);
  const finalGainRef = useRef<GainNode | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastTickRef = useRef<number | null>(null);
  const stepTimerRef = useRef<number | null>(null);

  const applyGainRouting = useCallback(
    (targetMode: AudioMode, muted: boolean) => {
      if (mediaConfig.useRealMediaFiles) {
        if (rawAudioRef.current && finalAudioRef.current) {
          rawAudioRef.current.muted = muted || targetMode !== 'raw';
          finalAudioRef.current.muted = muted || targetMode !== 'final';
        }
        return;
      }

      const ctx = audioCtxRef.current;
      if (!ctx || !rawGainRef.current || !finalGainRef.current || !masterGainRef.current) return;

      const now = ctx.currentTime;
      masterGainRef.current.gain.setTargetAtTime(muted ? 0 : 0.85, now, 0.02);
      rawGainRef.current.gain.setTargetAtTime(targetMode === 'raw' ? 1 : 0, now, 0.025);
      finalGainRef.current.gain.setTargetAtTime(targetMode === 'final' ? 1 : 0, now, 0.025);
    },
    [mediaConfig.useRealMediaFiles]
  );

  const startSynthEngine = useCallback(() => {
    if (audioCtxRef.current) {
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }
      return;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    audioCtxRef.current = ctx;

    const masterGain = ctx.createGain();
    masterGain.gain.value = isMuted ? 0 : 0.85;
    masterGain.connect(ctx.destination);
    masterGainRef.current = masterGain;

    const rawBus = ctx.createGain();
    const finalBus = ctx.createGain();
    rawBus.gain.value = mode === 'raw' ? 1 : 0;
    finalBus.gain.value = mode === 'final' ? 1 : 0;
    rawBus.connect(masterGain);
    finalBus.connect(masterGain);
    rawGainRef.current = rawBus;
    finalGainRef.current = finalBus;

    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    // Pista A: Audio crudo
    const rawNoise = ctx.createBufferSource();
    rawNoise.buffer = noiseBuffer;
    rawNoise.loop = true;
    const rawBandpass = ctx.createBiquadFilter();
    rawBandpass.type = 'bandpass';
    rawBandpass.frequency.value = 1150;
    rawBandpass.Q.value = 0.85;
    const rawNoiseLevel = ctx.createGain();
    rawNoiseLevel.gain.value = 0.095;

    const rawHum = ctx.createOscillator();
    rawHum.type = 'sawtooth';
    rawHum.frequency.value = 100;
    const rawHumFilter = ctx.createBiquadFilter();
    rawHumFilter.type = 'lowpass';
    rawHumFilter.frequency.value = 180;
    const rawHumGain = ctx.createGain();
    rawHumGain.gain.value = 0.03;

    rawNoise.connect(rawBandpass);
    rawBandpass.connect(rawNoiseLevel);
    rawNoiseLevel.connect(rawBus);
    rawHum.connect(rawHumFilter);
    rawHumFilter.connect(rawHumGain);
    rawHumGain.connect(rawBus);
    rawNoise.start();
    rawHum.start();

    // Pista B: Postproducción final
    const finalAmbNoise = ctx.createBufferSource();
    finalAmbNoise.buffer = noiseBuffer;
    finalAmbNoise.loop = true;
    const finalAirFilter = ctx.createBiquadFilter();
    finalAirFilter.type = 'lowpass';
    finalAirFilter.frequency.value = 340;
    const finalAmbGain = ctx.createGain();
    finalAmbGain.gain.value = 0.06;
    finalAmbNoise.connect(finalAirFilter);
    finalAirFilter.connect(finalAmbGain);
    finalAmbGain.connect(finalBus);
    finalAmbNoise.start();

    const chordFreqs = [73.42, 110.0, 174.61];
    chordFreqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = idx === 0 ? 160 : 520;

      const oscGain = ctx.createGain();
      oscGain.gain.value = idx === 0 ? 0.16 : 0.055;

      osc.connect(filter);
      filter.connect(oscGain);
      oscGain.connect(finalBus);
      osc.start();
    });

    stepTimerRef.current = window.setInterval(() => {
      if (!audioCtxRef.current || audioCtxRef.current.state !== 'running') return;
      const t = audioCtxRef.current.currentTime;

      const stepOsc = audioCtxRef.current.createOscillator();
      const stepEnv = audioCtxRef.current.createGain();
      stepOsc.type = 'sine';
      stepOsc.frequency.setValueAtTime(115, t);
      stepOsc.frequency.exponentialRampToValueAtTime(42, t + 0.11);
      stepEnv.gain.setValueAtTime(0.22, t);
      stepEnv.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      stepOsc.connect(stepEnv);
      stepEnv.connect(finalBus);
      stepOsc.start(t);
      stepOsc.stop(t + 0.15);

      const rawStepOsc = audioCtxRef.current.createOscillator();
      const rawStepEnv = audioCtxRef.current.createGain();
      rawStepOsc.type = 'triangle';
      rawStepOsc.frequency.setValueAtTime(420, t);
      rawStepOsc.frequency.exponentialRampToValueAtTime(240, t + 0.06);
      rawStepEnv.gain.setValueAtTime(0.035, t);
      rawStepEnv.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
      rawStepOsc.connect(rawStepEnv);
      rawStepEnv.connect(rawBus);
      rawStepOsc.start(t);
      rawStepOsc.stop(t + 0.08);
    }, 920);
  }, [isMuted, mode]);

  useEffect(() => {
    applyGainRouting(mode, isMuted);
  }, [mode, isMuted, applyGainRouting]);

  useEffect(() => {
    if (mediaConfig.useRealMediaFiles) return;

    if (!isPlaying) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastTickRef.current = null;
      return;
    }

    const tick = (timestamp: number) => {
      if (lastTickRef.current !== null) {
        const delta = (timestamp - lastTickRef.current) / 1000;
        setCurrentTime((prev) => {
          const next = prev + delta;
          return next >= duration ? 0 : next;
        });
      }
      lastTickRef.current = timestamp;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying, duration, mediaConfig.useRealMediaFiles]);

  useEffect(() => {
    return () => {
      if (stepTimerRef.current) clearInterval(stepTimerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  const handleTogglePlay = async () => {
    if (mediaConfig.useRealMediaFiles) {
      const video = videoRef.current;
      const raw = rawAudioRef.current;
      const final = finalAudioRef.current;
      if (!video || !raw || !final) return;

      if (isPlaying) {
        video.pause();
        raw.pause();
        final.pause();
        setIsPlaying(false);
      } else {
        raw.currentTime = video.currentTime;
        final.currentTime = video.currentTime;
        applyGainRouting(mode, isMuted);
        await Promise.all([video.play(), raw.play(), final.play()]);
        setIsPlaying(true);
      }
      return;
    }

    if (isPlaying) {
      if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
        await audioCtxRef.current.suspend();
      }
      setIsPlaying(false);
    } else {
      startSynthEngine();
      applyGainRouting(mode, isMuted);
      setIsPlaying(true);
    }
  };

  const handleRestart = () => {
    setCurrentTime(0);
    if (
      mediaConfig.useRealMediaFiles &&
      videoRef.current &&
      rawAudioRef.current &&
      finalAudioRef.current
    ) {
      videoRef.current.currentTime = 0;
      rawAudioRef.current.currentTime = 0;
      finalAudioRef.current.currentTime = 0;
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const targetTime = ratio * duration;
    setCurrentTime(targetTime);

    if (
      mediaConfig.useRealMediaFiles &&
      videoRef.current &&
      rawAudioRef.current &&
      finalAudioRef.current
    ) {
      videoRef.current.currentTime = targetTime;
      rawAudioRef.current.currentTime = targetTime;
      finalAudioRef.current.currentTime = targetTime;
    }
  };

  const activeState = states[mode];
  const progressRatio = duration > 0 ? currentTime / duration : 0;

  return (
    <section id="impacto" className="py-24 sm:py-28 border-t border-white/10 bg-[#0D0D0D]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <span className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
            {COMPARISON_CONTENT.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F5]">
            {COMPARISON_CONTENT.title}
          </h2>
          <p className="mt-3 text-[#A1A1AA] text-base leading-relaxed">
            {COMPARISON_CONTENT.subtitle}
          </p>
        </div>

        <div className="rounded-lg border border-white/10 bg-[#141414] overflow-hidden">
          {/* Contenedor 16:9 Reservado exclusivamente para el Video de Escena Sincronizada */}
          <div className="relative aspect-video bg-[#0B0B0B] border-b border-white/10 flex items-center justify-center p-6 text-center overflow-hidden">
            {mediaConfig.useRealMediaFiles && mediaConfig.videoSrc ? (
              <>
                {/* TODO: Conectar rutas reales en src/data/content.ts (mediaConfig) */}
                <video
                  ref={videoRef}
                  src={mediaConfig.videoSrc}
                  muted
                  playsInline
                  loop
                  onLoadedMetadata={(e) =>
                    setDuration(e.currentTarget.duration || COMPARISON_CONTENT.durationSeconds)
                  }
                  onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <audio ref={rawAudioRef} src={mediaConfig.rawAudioSrc} preload="auto" loop />
                <audio ref={finalAudioRef} src={mediaConfig.finalAudioSrc} preload="auto" loop />
              </>
            ) : (
              /* TODO: Insertar video de escena sincronizada configurando mediaConfig en src/data/content.ts */
              <span className="font-mono text-xs sm:text-sm tracking-wider text-[#A1A1AA]">
                [ ESPACIO RESERVADO: INSERTAR VIDEO DE ESCENA SINCRONIZADA ]
              </span>
            )}
          </div>

          {/* Consola de Controles de Audio y Alternancia A/B */}
          <div className="p-5 sm:p-6 bg-[#1A1A1A]">
            {/* Línea de tiempo / Onda interactiva */}
            <div
              role="slider"
              tabIndex={0}
              aria-label="Progreso de la escena"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(currentTime)}
              onClick={handleSeek}
              className="group cursor-pointer pb-5 mb-5 border-b border-white/10"
            >
              <div className="h-11 flex items-center gap-[3px] sm:gap-1">
                {WAVE_BARS.map((bar, index) => {
                  const barRatio = index / WAVE_BARS.length;
                  const isPassed = barRatio <= progressRatio;
                  const heightPct = mode === 'final' ? bar.final : bar.raw;

                  return (
                    <div
                      key={index}
                      style={{ height: `${heightPct}%` }}
                      className={`flex-1 rounded-sm transition-all duration-200 ${
                        isPassed
                          ? mode === 'final'
                            ? 'bg-[#D97706]'
                            : 'bg-zinc-300'
                          : 'bg-white/15 group-hover:bg-white/25'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Transporte + Selector A/B */}
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
                  className="inline-flex items-center justify-center w-10 h-10 rounded bg-[#F5F5F5] text-[#0A0A0A] hover:bg-[#D97706] transition-colors cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleRestart}
                  aria-label="Reiniciar"
                  className="inline-flex items-center justify-center w-10 h-10 rounded border border-white/10 bg-[#0A0A0A] text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
                  className="inline-flex items-center justify-center w-10 h-10 rounded border border-white/10 bg-[#0A0A0A] text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors cursor-pointer"
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4 text-red-500" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>

                <div className="ml-2 font-mono text-xs text-[#A1A1AA] tabular-nums">
                  <span className="text-[#F5F5F5]">{formatTime(currentTime)}</span>
                  <span className="mx-1 text-white/25">/</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Toggle A / B */}
              <div
                role="group"
                aria-label="Alternar entre audio crudo y postproducción final"
                className="grid grid-cols-1 sm:grid-cols-2 p-1 rounded bg-[#0A0A0A] border border-white/10 gap-1"
              >
                <button
                  type="button"
                  onClick={() => setMode('raw')}
                  aria-pressed={mode === 'raw'}
                  className={`px-4 py-2.5 rounded text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    mode === 'raw'
                      ? 'bg-zinc-800 text-[#F5F5F5]'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F5]'
                  }`}
                >
                  {states.raw.label}
                </button>

                <button
                  type="button"
                  onClick={() => setMode('final')}
                  aria-pressed={mode === 'final'}
                  className={`px-4 py-2.5 rounded text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    mode === 'final'
                      ? 'bg-[#D97706] text-[#0A0A0A] font-semibold'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F5]'
                  }`}
                >
                  {states.final.label}
                </button>
              </div>
            </div>

            <p className="mt-4 pt-4 border-t border-white/5 text-sm text-[#A1A1AA]">
              {activeState.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
