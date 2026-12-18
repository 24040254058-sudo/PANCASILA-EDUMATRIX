import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Headphones,
  Heart,
  KeyRound,
  Loader2,
  Lock,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Volume2,
  Wind,
} from 'lucide-react';
import { AUDIO_SCENARIOS } from '../data/educationalData';
import { AudioScenario } from '../types';
import { isSpeechSupported, playSchoolBellCue, stopAllSpeech } from '../utils/speech';

interface AudioSimPageProps {
  isUnlocked: boolean;
  onOpenCodeModal: () => void;
}

type VoiceEngine = 'ai-child' | 'browser-child';

export const AudioSimPage: React.FC<AudioSimPageProps> = ({ isUnlocked, onOpenCodeModal }) => {
  const [teacherDemoMode, setTeacherDemoMode] = useState(false);
  const [selectedId, setSelectedId] = useState<string>(AUDIO_SCENARIOS[0].id);
  const [voiceEngine, setVoiceEngine] = useState<VoiceEngine>('ai-child');
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState<'pelan' | 'normal'>('normal');
  const [activeLineIdx, setActiveLineIdx] = useState<number>(-1);
  const [calmModalOpen, setCalmModalOpen] = useState(false);
  const [breathStep, setBreathStep] = useState(1);

  // Quick emoticon reflections below player
  const [feelingPick, setFeelingPick] = useState<string | null>(null);
  const [actionPick, setActionPick] = useState<string | null>(null);

  const fallbackTimerRef = useRef<number | null>(null);
  const lineTimersRef = useRef<number[]>([]);
  const cancelledRef = useRef(false);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const blobUrlCacheRef = useRef<Map<string, string>>(new Map());

  const activeScenario: AudioScenario =
    AUDIO_SCENARIOS.find((s) => s.id === selectedId) || AUDIO_SCENARIOS[0];

  const allAccessible = isUnlocked || teacherDemoMode;

  const clearAllTimers = () => {
    if (fallbackTimerRef.current) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    lineTimersRef.current.forEach((t) => window.clearTimeout(t));
    lineTimersRef.current = [];
  };

  useEffect(() => {
    const cache = blobUrlCacheRef.current;
    return () => {
      cancelledRef.current = true;
      clearAllTimers();
      stopAllSpeech();
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current = null;
      }
      cache.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  // Breathing guide 1-2-3 timer
  useEffect(() => {
    if (!calmModalOpen) return;
    const id = window.setInterval(() => {
      setBreathStep((s) => (s >= 3 ? 1 : s + 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [calmModalOpen]);

  const stopPlayback = () => {
    cancelledRef.current = true;
    clearAllTimers();
    stopAllSpeech();
    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setIsPaused(false);
    setActiveLineIdx(-1);
  };

  // Browser fallback / child-pitched Web Speech line-by-line player
  const playBrowserFromLine = (idx: number, scenario: AudioScenario, mode: 'pelan' | 'normal') => {
    if (cancelledRef.current) return;
    if (idx >= scenario.lines.length) {
      setIsPlaying(false);
      setIsPaused(false);
      setActiveLineIdx(-1);
      return;
    }

    setActiveLineIdx(idx);
    const line = scenario.lines[idx];
    const baseRate = mode === 'pelan' ? 0.82 : 0.98;
    const lineRate = Math.max(0.65, Math.min(1.25, baseRate + line.rateOffset));
    const estimatedMs = Math.max(2200, line.text.length * (mode === 'pelan' ? 76 : 58));

    if (isSpeechSupported()) {
      try {
        window.speechSynthesis.cancel();
        const utt = new SpeechSynthesisUtterance(line.text.replace(/[“”]/g, ''));
        utt.lang = 'id-ID';
        utt.rate = lineRate;
        utt.pitch = line.pitch;

        const voices = window.speechSynthesis.getVoices();
        const idVoice =
          voices.find(
            (v) =>
              v.lang.toLowerCase().startsWith('id') &&
              (v.name.toLowerCase().includes('female') ||
                v.name.toLowerCase().includes('gadis') ||
                v.name.toLowerCase().includes('damayanti')),
          ) || voices.find((v) => v.lang.toLowerCase().startsWith('id'));
        if (idVoice) utt.voice = idVoice;

        let finished = false;
        const advance = () => {
          if (finished || cancelledRef.current) return;
          finished = true;
          if (fallbackTimerRef.current) window.clearTimeout(fallbackTimerRef.current);
          playBrowserFromLine(idx + 1, scenario, mode);
        };

        utt.onend = advance;
        utt.onerror = advance;
        fallbackTimerRef.current = window.setTimeout(advance, estimatedMs + 2400);
        window.speechSynthesis.speak(utt);
        return;
      } catch {
        // timer fallback
      }
    }

    fallbackTimerRef.current = window.setTimeout(() => {
      playBrowserFromLine(idx + 1, scenario, mode);
    }, estimatedMs);
  };

  // Sync highlighted dialogue lines proportionally with AI WAV audio duration
  const attachHighlightSync = (audio: HTMLAudioElement, scenario: AudioScenario) => {
    const syncLines = () => {
      if (!audio.duration || !Number.isFinite(audio.duration)) return;
      const totalChars = scenario.lines.reduce((sum, l) => sum + l.text.length, 0);
      const progress = Math.min(1, audio.currentTime / audio.duration);
      let acc = 0;
      for (let i = 0; i < scenario.lines.length; i++) {
        const share = scenario.lines[i].text.length / totalChars;
        acc += share;
        if (progress <= acc || i === scenario.lines.length - 1) {
          setActiveLineIdx(i);
          break;
        }
      }
    };
    audio.ontimeupdate = syncLines;
  };

  const playAiChildVoice = async (scenario: AudioScenario, mode: 'pelan' | 'normal') => {
    setAudioError(null);
    const cacheKey = `${scenario.id}:${mode}`;
    let objectUrl = blobUrlCacheRef.current.get(cacheKey);

    if (!objectUrl) {
      setIsLoadingAudio(true);
      try {
        const resp = await fetch('/api/tts/dialogue', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            cacheKey: scenario.id,
            speed: mode,
            lines: scenario.lines.map((l) => ({
              speaker: l.speaker,
              voice: l.voice,
              style: l.style,
              text: l.ttsText,
            })),
          }),
        });

        if (!resp.ok) {
          const errData = await resp.json().catch(() => ({}));
          throw new Error(errData.error || `Gagal membuat suara dialog anak (HTTP ${resp.status}).`);
        }

        const blob = await resp.blob();
        objectUrl = URL.createObjectURL(blob);
        blobUrlCacheRef.current.set(cacheKey, objectUrl);
      } catch (err) {
        setIsLoadingAudio(false);
        setIsPlaying(false);
        setAudioError(
          err instanceof Error
            ? err.message
            : 'Gagal memuat suara anak AI. Anda dapat beralih ke mode Suara Peramban (Child Pitch).',
        );
        return;
      }
      setIsLoadingAudio(false);
    }

    if (cancelledRef.current) return;

    playSchoolBellCue();
    const audio = new Audio(objectUrl);
    audioElRef.current = audio;
    setActiveLineIdx(0);
    setIsPlaying(true);
    setIsPaused(false);
    attachHighlightSync(audio, scenario);

    audio.onended = () => {
      setIsPlaying(false);
      setIsPaused(false);
      setActiveLineIdx(-1);
    };
    audio.onerror = () => {
      setIsPlaying(false);
      setIsPaused(false);
      setAudioError('Pemutar audio mengalami kendala saat memutar berkas suara.');
    };

    try {
      await audio.play();
    } catch {
      setIsPlaying(false);
      setAudioError('Klik Putar Audio sekali lagi untuk mengizinkan pemutaran suara di browser.');
    }
  };

  const handlePlayOrResume = () => {
    setAudioError(null);
    if (isPaused) {
      if (voiceEngine === 'ai-child' && audioElRef.current) {
        setIsPaused(false);
        setIsPlaying(true);
        audioElRef.current.play().catch(() => {});
        return;
      }

      if (isSpeechSupported()) {
        try {
          window.speechSynthesis.resume();
        } catch {
          // ignore
        }
      }
      cancelledRef.current = false;
      setIsPaused(false);
      setIsPlaying(true);
      if (activeLineIdx >= 0 && !isSpeechSupported()) {
        playBrowserFromLine(activeLineIdx, activeScenario, speed);
      }
      return;
    }

    cancelledRef.current = false;
    if (voiceEngine === 'ai-child') {
      void playAiChildVoice(activeScenario, speed);
    } else {
      playSchoolBellCue();
      setIsPlaying(true);
      setIsPaused(false);
      playBrowserFromLine(0, activeScenario, speed);
    }
  };

  const handlePause = () => {
    if (voiceEngine === 'ai-child' && audioElRef.current) {
      audioElRef.current.pause();
      setIsPaused(true);
      setIsPlaying(false);
      return;
    }
    if (isSpeechSupported()) {
      try {
        window.speechSynthesis.pause();
      } catch {
        // ignore
      }
    }
    clearAllTimers();
    setIsPaused(true);
    setIsPlaying(false);
  };

  const handleRestart = () => {
    stopPlayback();
    window.setTimeout(() => {
      cancelledRef.current = false;
      if (voiceEngine === 'ai-child') {
        void playAiChildVoice(activeScenario, speed);
      } else {
        playSchoolBellCue();
        setIsPlaying(true);
        setIsPaused(false);
        playBrowserFromLine(0, activeScenario, speed);
      }
    }, 60);
  };

  const handleSelectScenario = (sc: AudioScenario) => {
    if (!sc.isFree && !allAccessible) {
      onOpenCodeModal();
      return;
    }
    stopPlayback();
    setAudioError(null);
    setSelectedId(sc.id);
    setFeelingPick(null);
    setActionPick(null);
  };

  const roleBadgeClass = (roleTag: 'Pengejek' | 'Korban' | 'Saksi') => {
    if (roleTag === 'Pengejek') return 'text-rose-300';
    if (roleTag === 'Saksi') return 'text-emerald-300';
    return 'text-sky-300';
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Reminder Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#1B2F4E] to-[#172B47] border border-amber-300/30 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-400/15 border border-amber-300/40 flex items-center justify-center text-amber-300 shrink-0">
            <Headphones className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-display text-lg sm:text-xl font-bold text-slate-50">
              Pasang Earphone Kamu — Dengarkan dengan Hati
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              Dialog suara anak SD secara langsung (bukan narasi biasa): rasakan bagaimana rasanya diolok-olok teman dan belajar berani membela.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {!isUnlocked && (
            <button
              type="button"
              onClick={() => setTeacherDemoMode((v) => !v)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                teacherDemoMode
                  ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                  : 'bg-[#0F1D32] border-sky-300/20 text-slate-200 hover:border-amber-300/40'
              }`}
            >
              {teacherDemoMode ? 'Mode Demo Guru: Aktif' : 'Aktifkan Mode Demo Guru'}
            </button>
          )}
        </div>
      </div>

      {/* 4 Scenario Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {AUDIO_SCENARIOS.map((sc) => {
          const locked = !sc.isFree && !allAccessible;
          const isSelected = sc.id === selectedId;

          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => handleSelectScenario(sc)}
              className={`text-left p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between min-h-[136px] ${
                isSelected
                  ? 'bg-[#1B2F4E] border-amber-300 shadow-lg'
                  : locked
                    ? 'bg-[#101F36]/75 border-sky-300/10 opacity-75 hover:opacity-95'
                    : 'bg-[#1B2F4E]/80 border-sky-300/15 hover:border-sky-300/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-amber-300">
                  Skenario {sc.number} · {sc.role}
                </span>
                {locked ? (
                  <Lock className="w-3.5 h-3.5 text-slate-400" />
                ) : sc.isFree ? (
                  <span className="text-emerald-300 font-semibold">Gratis</span>
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                )}
              </div>
              <div className="mt-2">
                <h2 className="font-display font-bold text-sm sm:text-base text-slate-100 leading-snug">
                  {sc.title}
                </h2>
                <p className="text-xs text-slate-300 mt-1 line-clamp-2">{sc.subtitle}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Audio Player + Multi-Speaker Child Dialogue */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 rounded-2xl bg-[#1B2F4E]/90 border border-sky-300/15 p-6 flex flex-col justify-between space-y-5 shadow-lg">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-300">
              <span>
                Skenario {activeScenario.number} · Peran {activeScenario.role}
              </span>
              <span>Dialog Suara Anak SD</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-50">
              {activeScenario.title}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">{activeScenario.silaConnection}</p>
          </div>

          {/* Voice Engine Selector */}
          <div className="space-y-1.5">
            <span className="text-xs font-medium text-slate-300 block">Jenis Suara:</span>
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#0F1D32] border border-sky-300/15">
              <button
                type="button"
                onClick={() => {
                  stopPlayback();
                  setAudioError(null);
                  setVoiceEngine('ai-child');
                }}
                className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  voiceEngine === 'ai-child'
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Suara Anak Asli (AI)
              </button>
              <button
                type="button"
                onClick={() => {
                  stopPlayback();
                  setAudioError(null);
                  setVoiceEngine('browser-child');
                }}
                className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  voiceEngine === 'browser-child'
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Suara Peramban (Offline)
              </button>
            </div>
          </div>

          {/* Animated Waveform Visualizer */}
          <div className="rounded-xl bg-[#0F1D32] border border-sky-300/15 p-4">
            <div className="flex items-center justify-center gap-1.5 h-16">
              {Array.from({ length: 18 }).map((_, idx) => (
                <span
                  key={idx}
                  style={{
                    animationDelay: `${(idx % 6) * 0.12}s`,
                    height: isPlaying ? `${28 + ((idx * 17) % 32)}px` : '14px',
                  }}
                  className={`w-1.5 rounded-full transition-all ${
                    isPlaying ? 'bg-amber-300 wave-bar' : 'bg-sky-300/30'
                  }`}
                />
              ))}
            </div>
            <p className="text-center text-xs text-slate-300 mt-2 tabular-nums">
              {isLoadingAudio
                ? 'Menyiapkan dialog suara anak SD...'
                : isPlaying
                  ? `Dialog ${Math.max(1, activeLineIdx + 1)} dari ${activeScenario.lines.length} · ${
                      activeScenario.lines[Math.max(0, activeLineIdx)]?.speaker || ''
                    }`
                  : isPaused
                    ? 'Audio dijeda sementara'
                    : 'Tekan Putar Audio untuk mendengarkan percakapan anak'}
            </p>
          </div>

          {audioError && (
            <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-400/35 text-xs text-rose-100 space-y-2">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
                <span>{audioError}</span>
              </div>
              {voiceEngine === 'ai-child' && (
                <button
                  type="button"
                  onClick={() => {
                    setAudioError(null);
                    setVoiceEngine('browser-child');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F1D32] border border-sky-300/25 text-sky-200 font-semibold cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Coba Pakai Suara Peramban
                </button>
              )}
            </div>
          )}

          {/* Speed & Playback Controls */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-300">Tempo Dialog:</span>
              <div className="inline-flex p-1 rounded-lg bg-[#0F1D32] border border-sky-300/15">
                <button
                  type="button"
                  onClick={() => setSpeed('pelan')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                    speed === 'pelan' ? 'bg-amber-400 text-slate-950' : 'text-slate-300'
                  }`}
                >
                  Pelan
                </button>
                <button
                  type="button"
                  onClick={() => setSpeed('normal')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                    speed === 'normal' ? 'bg-amber-400 text-slate-950' : 'text-slate-300'
                  }`}
                >
                  Normal
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {!isPlaying ? (
                <button
                  type="button"
                  disabled={isLoadingAudio}
                  onClick={handlePlayOrResume}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 disabled:opacity-60 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer"
                >
                  {isLoadingAudio ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Memuat Suara...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      {isPaused ? 'Lanjutkan' : 'Putar Audio'}
                    </>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handlePause}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-sm cursor-pointer"
                >
                  <Pause className="w-4 h-4 fill-current" />
                  Jeda
                </button>
              )}
              <button
                type="button"
                disabled={isLoadingAudio}
                onClick={handleRestart}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-sky-300/20 text-slate-200 hover:bg-white/5 text-sm font-medium cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Ulang
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                stopPlayback();
                setCalmModalOpen(true);
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/35 text-rose-200 text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
            >
              <Wind className="w-4 h-4" />
              Berhenti &amp; Tenangkan Diri
            </button>
          </div>
        </div>

        {/* Highlighted Child Dialogue Transcript */}
        <div className="lg:col-span-7 rounded-2xl bg-[#1B2F4E]/90 border border-sky-300/15 p-6 flex flex-col justify-between shadow-lg">
          <div>
            <h3 className="font-display text-base font-bold text-slate-100 mb-3">
              Naskah Dialog Anak (Tersorot Otomatis Saat Suara Diputar)
            </h3>
            <div className="space-y-3">
              {activeScenario.lines.map((line, idx) => {
                const isActive = idx === activeLineIdx;
                return (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-xl transition-colors border space-y-1 ${
                      isActive
                        ? 'bg-amber-400/15 border-amber-300/60 text-amber-50 shadow-sm'
                        : 'bg-[#101F36]/75 border-sky-300/10 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span className={roleBadgeClass(line.roleTag)}>{line.speaker}</span>
                      <span aria-hidden="true" className="text-slate-500">
                        ·
                      </span>
                      <span className="text-slate-400 font-medium">
                        {line.roleTag === 'Pengejek'
                          ? 'Teman yang Mengolok'
                          : line.roleTag === 'Saksi'
                            ? 'Teman Penolong'
                            : 'Suara Anak / Korban'}
                      </span>
                    </div>
                    <p
                      className={`text-sm sm:text-base leading-relaxed ${
                        isActive ? 'font-semibold text-white' : ''
                      }`}
                    >
                      {line.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {!isUnlocked && !teacherDemoMode && (
            <div className="mt-4 p-3.5 rounded-xl bg-[#101F36] border border-amber-300/25 flex items-center justify-between gap-3">
              <p className="text-xs text-slate-300">
                Ingin membuka Skenario 2–4 untuk seluruh kelas?
              </p>
              <button
                type="button"
                onClick={onOpenCodeModal}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer shrink-0"
              >
                <KeyRound className="w-3.5 h-3.5" />
                Masukkan Kode
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 2 Quick Emoticon Reflection Questions */}
      <div className="rounded-2xl bg-[#1B2F4E]/90 border border-sky-300/15 p-6 space-y-5 shadow-lg">
        <div className="flex items-center gap-2 text-amber-300">
          <Heart className="w-4 h-4" />
          <h3 className="font-display text-lg font-bold text-slate-50">
            Refleksi Cepat Setelah Mendengarkan
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2.5">
            <p className="text-sm font-semibold text-slate-100">
              1. Bagaimana perasaan hatimu setelah mendengar suara ejekan &amp; curhatan tadi?
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { emoji: '😊', label: 'Peduli & Siap Bantu' },
                { emoji: '🥺', label: 'Tersentuh' },
                { emoji: '😢', label: 'Sedih untuk Teman' },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setFeelingPick(item.label)}
                  className={`p-3 rounded-xl border text-center transition-colors cursor-pointer ${
                    feelingPick === item.label
                      ? 'bg-amber-400/20 border-amber-300 text-amber-100'
                      : 'bg-[#101F36] border-sky-300/15 text-slate-200 hover:border-sky-300/40'
                  }`}
                >
                  <span className="text-2xl block">{item.emoji}</span>
                  <span className="text-xs font-medium mt-1 block">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-sm font-semibold text-slate-100">
              2. Jika melihat kejadian ini di kelas, apa langkah pertamamu?
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { emoji: '🤝', label: 'Temani Korban' },
                { emoji: '🗣️', label: 'Lapor ke Guru' },
                { emoji: '🛡️', label: 'Hentikan Ejekan' },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setActionPick(item.label)}
                  className={`p-3 rounded-xl border text-center transition-colors cursor-pointer ${
                    actionPick === item.label
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                      : 'bg-[#101F36] border-sky-300/15 text-slate-200 hover:border-sky-300/40'
                  }`}
                >
                  <span className="text-2xl block">{item.emoji}</span>
                  <span className="text-xs font-medium mt-1 block">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {feelingPick && actionPick && (
          <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-xs sm:text-sm text-emerald-100 flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              Terima kasih sudah mendengarkan dengan hati! Sikapmu memilih{' '}
              <span className="font-semibold">{actionPick}</span> adalah cerminan anak Pancasila yang hebat.
            </span>
          </div>
        )}
      </div>

      {/* Breathing / Calm Down Modal */}
      {calmModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setCalmModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="max-w-md w-full bg-[#1B2F4E] border border-sky-300/30 rounded-3xl p-6 text-center space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-16 h-16 mx-auto rounded-full bg-sky-400/20 border-2 border-sky-300/50 flex items-center justify-center text-sky-200 font-display text-2xl font-extrabold tabular-nums">
              {breathStep}
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-xl font-bold text-slate-50">
                Tarik Napas Perlahan (3 Detik)
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                Tidak apa-apa merasa sedih atau tersentuh saat mendengar cerita teman. Tarik napas pelan 1... 2... 3..., lalu hembuskan dengan tenang.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#101F36] border border-emerald-400/30 text-left flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Ingat ya,{' '}
                <span className="font-semibold text-emerald-200">
                  Ibu dan Bapak Guru adalah tempat yang aman untuk bercerita
                </span>
                . Kamu tidak pernah sendirian di sekolah.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCalmModalOpen(false)}
              className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer"
            >
              Saya Sudah Merasa Lebih Tenang
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
