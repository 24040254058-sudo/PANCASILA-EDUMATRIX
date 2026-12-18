import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Expand,
  HeartHandshake,
  KeyRound,
  Lock,
  QrCode,
  RotateCcw,
  Star,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { GRID_TILES_BY_THEME } from '../data/educationalData';
import { GridThemeId, GridTile, TabId } from '../types';
import { loadCustomIllustration } from '../utils/storage';
import { speakIndonesian, stopAllSpeech } from '../utils/speech';

const DEFAULT_ILLUSTRATION_URL = '/assets/aistudio/image_1b6aaf06.png';

interface PlayGridPageProps {
  isUnlocked: boolean;
  completedGrids: number[];
  onCompleteGrid: (tileNumber: number) => void;
  onResetProgress: () => void;
  onOpenCodeModal: () => void;
  onNavigate: (tab: TabId) => void;
  onOpenLightbox: (imgUrl: string) => void;
  customIllustration: string | null;
}

export const PlayGridPage: React.FC<PlayGridPageProps> = ({
  isUnlocked,
  completedGrids,
  onCompleteGrid,
  onResetProgress,
  onOpenCodeModal,
  onNavigate,
  onOpenLightbox,
  customIllustration,
}) => {
  const [theme, setTheme] = useState<GridThemeId>('anti-perundungan');
  const [activeTile, setActiveTile] = useState<GridTile | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasChecked, setHasChecked] = useState(false);
  const [crossroadsRole, setCrossroadsRole] = useState<'korban' | 'saksi' | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const tiles = GRID_TILES_BY_THEME[theme];
  const illuSrc = customIllustration || loadCustomIllustration() || DEFAULT_ILLUSTRATION_URL;

  const row1 = tiles.slice(0, 5); // 1 -> 5
  const row2 = tiles.slice(5, 10); // 6 -> 10 (rendered 10 <- 6 on desktop)
  const row2Display = [...row2].reverse();

  const validCompletedCount = completedGrids.filter((n) => n >= 1 && n <= 10).length;

  const openTile = (tile: GridTile) => {
    const locked = tile.number >= 4 && !isUnlocked;
    if (locked) {
      onOpenCodeModal();
      return;
    }
    stopAllSpeech();
    setIsSpeaking(false);
    setActiveTile(tile);
    setSelectedOption(null);
    setHasChecked(false);
    setCrossroadsRole(null);
  };

  const closeTile = () => {
    stopAllSpeech();
    setIsSpeaking(false);
    setActiveTile(null);
  };

  const handlePlayCrossroadsAudio = async (text: string) => {
    if (isSpeaking) {
      stopAllSpeech();
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(true);
    speakIndonesian(
      text,
      0.94,
      () => setIsSpeaking(false),
      () => setIsSpeaking(false),
      1.56,
    );
  };

  const renderTileCard = (tile: GridTile) => {
    const isLocked = tile.number >= 4 && !isUnlocked;
    const isDone = completedGrids.includes(tile.number);

    return (
      <button
        key={tile.number}
        type="button"
        onClick={() => openTile(tile)}
        className={`relative text-left p-3.5 rounded-2xl border transition-all duration-200 min-h-[120px] flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
          isDone
            ? 'bg-gradient-to-br from-emerald-500/20 to-amber-400/15 border-amber-300/60 shadow-lg shadow-amber-500/10'
            : isLocked
              ? 'bg-[#101F36]/75 border-sky-300/10 opacity-75 hover:opacity-95'
              : 'bg-[#1B2F4E]/95 border-sky-300/25 hover:border-amber-300/60 hover:-translate-y-0.5 shadow-md'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className={`w-8 h-8 rounded-xl font-display font-extrabold text-sm flex items-center justify-center tabular-nums ${
              isDone
                ? 'bg-amber-400 text-slate-950'
                : isLocked
                  ? 'bg-slate-800 text-slate-400'
                  : 'bg-[#0F1D32] text-amber-300 border border-amber-300/30'
            }`}
          >
            {tile.number}
          </span>
          {isDone ? (
            <span className="inline-flex items-center gap-1 text-amber-300 text-xs font-semibold">
              <Star className="w-4 h-4 fill-amber-300" />
              Selesai
            </span>
          ) : isLocked ? (
            <Lock className="w-4 h-4 text-slate-400" />
          ) : (
            <span className="text-[11px] font-semibold text-sky-200">Buka</span>
          )}
        </div>

        <div className="mt-2.5">
          <p className="text-xs sm:text-sm font-bold text-slate-100 leading-snug line-clamp-2">
            {tile.shortTitle}
          </p>
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Mini Banner Ilustrasi */}
      <div className="rounded-2xl bg-[#1B2F4E]/90 border border-sky-300/15 p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => onOpenLightbox(illuSrc)}
            className="shrink-0 rounded-xl overflow-hidden border border-amber-300/40 w-24 h-16 cursor-pointer group relative"
          >
            <img
              src={illuSrc}
              alt="Thumbnail ilustrasi matras 10 grid Pancasila Edumatrix"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />
          </button>
          <div>
            <h1 className="font-display text-lg sm:text-xl font-bold text-slate-50">
              Papan 10 Grid Interaktif — Jalur Matras Empathy Walk
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              Klik kotak sesuai langkahmu di matras fisik 10 grid. Grid 1–3 gratis, Grid 4–10 terbuka dengan kode{' '}
              <span className="font-mono text-amber-300 font-semibold">EDUMATRIX</span>.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenLightbox(illuSrc)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0F1D32] hover:bg-[#102644] text-slate-200 border border-sky-300/20 text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            <Expand className="w-3.5 h-3.5 text-amber-300" />
            Lihat Ilustrasi
          </button>
          {!isUnlocked && (
            <button
              type="button"
              onClick={onOpenCodeModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              <KeyRound className="w-3.5 h-3.5" />
              Buka Grid 4–10
            </button>
          )}
        </div>
      </div>

      {/* Controls: Theme Switch + Star Counter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="inline-flex items-center p-1 rounded-xl bg-[#101F36] border border-sky-300/15 self-start">
          <button
            type="button"
            onClick={() => setTheme('anti-perundungan')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              theme === 'anti-perundungan'
                ? 'bg-amber-400 text-slate-950 shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Paket Anti-Perundungan
          </button>
          <button
            type="button"
            onClick={() => setTheme('sejarah-pancasila')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              theme === 'sejarah-pancasila'
                ? 'bg-amber-400 text-slate-950 shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Paket Sejarah Pancasila (BPUPKI &amp; PPKI)
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1B2F4E] border border-amber-300/30">
            <Star className="w-4 h-4 text-amber-300 fill-amber-300" />
            <span className="text-xs sm:text-sm font-semibold text-slate-100 tabular-nums">
              {validCompletedCount} / 10 Bintang Kotak
            </span>
          </div>
          {completedGrids.length > 0 && (
            <button
              type="button"
              onClick={onResetProgress}
              title="Ulangi langkah papan"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-sky-300/20 text-slate-300 hover:text-white hover:bg-white/5 text-xs font-medium cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Ulangi
            </button>
          )}
        </div>
      </div>

      {/* 10-Tile Snake Path Board */}
      <div className="rounded-3xl bg-[#101F36]/80 border border-sky-300/15 p-4 sm:p-6 space-y-4 shadow-xl">
        {/* ROW 1: 1 -> 5 (Left to Right) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {row1.map((tile, idx) => (
            <div key={tile.number} className="relative flex items-stretch gap-2">
              <div className="flex-1">{renderTileCard(tile)}</div>
              {idx < row1.length - 1 && (
                <div className="hidden lg:flex items-center text-amber-300/70 shrink-0" aria-hidden="true">
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Turn Down Connector on Right (5 -> 6) */}
        <div className="hidden lg:grid grid-cols-5 gap-3">
          <div className="col-start-5 flex justify-center text-amber-300/80" aria-hidden="true">
            <ArrowDown className="w-5 h-5" />
          </div>
        </div>

        {/* ROW 2: 6 -> 10 (Right to Left visually: 10 <- 9 <- 8 <- 7 <- 6) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {row2Display.map((tile, idx) => (
            <div key={tile.number} className="relative flex items-stretch gap-2">
              <div className="flex-1">{renderTileCard(tile)}</div>
              {idx < row2Display.length - 1 && (
                <div className="hidden lg:flex items-center text-amber-300/70 shrink-0" aria-hidden="true">
                  <ArrowLeft className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Tile Modal */}
      {activeTile && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeTile}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="max-w-xl w-full bg-[#1B2F4E] border border-amber-300/30 rounded-2xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-sky-300/15">
              <div>
                <p className="text-xs font-semibold text-amber-300">
                  Kotak {activeTile.number} dari 10 ·{' '}
                  {theme === 'anti-perundungan' ? 'Anti-Perundungan' : 'Sejarah Pancasila'}
                </p>
                <h2 className="font-display text-xl font-bold text-slate-50 mt-0.5">
                  {activeTile.shortTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeTile}
                className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {/* GRID 2: SCAN VIDEO */}
              {activeTile.kind === 'scan' && (
                <div className="space-y-4">
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    {activeTile.prompt}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        onCompleteGrid(activeTile.number);
                        closeTile();
                        onNavigate('kasus-barcode');
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer"
                    >
                      <QrCode className="w-4 h-4" />
                      Buka Video Kasus &amp; Barcode
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onCompleteGrid(activeTile.number);
                        closeTile();
                      }}
                      className="px-4 py-2.5 rounded-xl border border-emerald-400/40 text-emerald-200 hover:bg-emerald-500/15 text-sm font-semibold cursor-pointer"
                    >
                      Tandai Kotak Selesai
                    </button>
                  </div>
                </div>
              )}

              {/* GRID 4: CROSSROADS (Korban & Saksi ONLY) */}
              {activeTile.kind === 'crossroads' && (
                <div className="space-y-4">
                  <p className="text-sm text-slate-200 leading-relaxed">
                    Pilih salah satu peran di persimpangan Empathy Walk untuk merasakan hati temanmu (tanpa peran pelaku agar kita hanya menumbuhkan empati dan keberanian menolong):
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        stopAllSpeech();
                        setIsSpeaking(false);
                        setCrossroadsRole('korban');
                      }}
                      className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                        crossroadsRole === 'korban'
                          ? 'bg-sky-500/20 border-sky-300 text-white'
                          : 'bg-[#101F36] border-sky-300/20 text-slate-200 hover:border-sky-300/50'
                      }`}
                    >
                      <p className="font-display font-bold text-base text-sky-200">Peran Korban</p>
                      <p className="text-xs text-slate-300 mt-1">
                        Merasakan bagaimana rasanya saat dijauhi teman.
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        stopAllSpeech();
                        setIsSpeaking(false);
                        setCrossroadsRole('saksi');
                      }}
                      className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                        crossroadsRole === 'saksi'
                          ? 'bg-emerald-500/20 border-emerald-300 text-white'
                          : 'bg-[#101F36] border-sky-300/20 text-slate-200 hover:border-emerald-300/50'
                      }`}
                    >
                      <p className="font-display font-bold text-base text-emerald-200">Peran Saksi</p>
                      <p className="text-xs text-slate-300 mt-1">
                        Belajar berani menyapa, menemani, dan membantu.
                      </p>
                    </button>
                  </div>

                  {crossroadsRole && (
                    <div className="p-4 rounded-xl bg-[#101F36] border border-amber-300/30 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
                          <HeartHandshake className="w-4 h-4" />
                          Dialog {crossroadsRole === 'korban' ? 'Peran Korban' : 'Peran Saksi Penolong'}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handlePlayCrossroadsAudio(
                              crossroadsRole === 'korban'
                                ? activeTile.korbanStory || ''
                                : activeTile.saksiStory || '',
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400/15 hover:bg-amber-400/25 text-amber-200 border border-amber-300/30 text-xs font-semibold cursor-pointer"
                        >
                          {isSpeaking ? (
                            <>
                              <VolumeX className="w-3.5 h-3.5" /> Hentikan Audio
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5" /> Dengarkan Audio
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-sm text-slate-100 leading-relaxed">
                        {crossroadsRole === 'korban'
                          ? activeTile.korbanStory
                          : activeTile.saksiStory}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onCompleteGrid(activeTile.number);
                          closeTile();
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Selesai &amp; Raih Bintang Kotak 4
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* GRID 10: FINISH */}
              {activeTile.kind === 'finish' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-amber-400/10 border border-amber-300/30 flex items-start gap-3">
                    <Award className="w-6 h-6 text-amber-300 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-100 leading-relaxed">{activeTile.prompt}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onCompleteGrid(activeTile.number);
                      closeTile();
                      onNavigate('dashboard-siswa');
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer"
                  >
                    Menuju Dashboard Siswa (Evaluasi &amp; Refleksi)
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* QUESTION TILES */}
              {activeTile.options && activeTile.prompt && (
                <div className="space-y-4">
                  <p className="text-sm sm:text-base font-medium text-slate-100 leading-relaxed">
                    {activeTile.prompt}
                  </p>
                  <div className="space-y-2.5">
                    {activeTile.options.map((opt, idx) => {
                      const isSelected = selectedOption === idx;
                      const isCorrect = idx === activeTile.correctIndex;
                      let style = 'bg-[#101F36] border-sky-300/20 text-slate-200 hover:border-amber-300/50';
                      if (hasChecked) {
                        if (isCorrect) {
                          style = 'bg-emerald-500/20 border-emerald-400 text-emerald-100';
                        } else if (isSelected && !isCorrect) {
                          style = 'bg-rose-500/20 border-rose-400 text-rose-100';
                        }
                      } else if (isSelected) {
                        style = 'bg-amber-400/20 border-amber-300 text-amber-100';
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={hasChecked}
                          onClick={() => setSelectedOption(idx)}
                          className={`w-full text-left p-3.5 rounded-xl border text-sm transition-colors flex items-start gap-3 cursor-pointer ${style}`}
                        >
                          <span className="font-mono font-bold shrink-0">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {!hasChecked ? (
                    <button
                      type="button"
                      disabled={selectedOption === null}
                      onClick={() => {
                        setHasChecked(true);
                        if (selectedOption === activeTile.correctIndex) {
                          onCompleteGrid(activeTile.number);
                        }
                      }}
                      className="w-full py-2.5 rounded-xl bg-amber-400 disabled:opacity-40 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-colors cursor-pointer"
                    >
                      Periksa Jawaban
                    </button>
                  ) : (
                    <div className="space-y-3">
                      <div
                        className={`p-3.5 rounded-xl border text-sm ${
                          selectedOption === activeTile.correctIndex
                            ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-100'
                            : 'bg-rose-500/15 border-rose-400/40 text-rose-100'
                        }`}
                      >
                        <p className="font-bold mb-1">
                          {selectedOption === activeTile.correctIndex
                            ? 'BENAR · Hebat! Bintang kotak berhasil diraih.'
                            : 'BELUM TEPAT · Yuk simak penjelasannya dan coba lagi.'}
                        </p>
                        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                          {activeTile.explanation}
                        </p>
                      </div>
                      <div className="flex items-center justify-end gap-2.5">
                        {selectedOption !== activeTile.correctIndex && (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedOption(null);
                              setHasChecked(false);
                            }}
                            className="px-4 py-2 rounded-xl border border-sky-300/25 text-slate-200 hover:bg-white/5 text-xs font-semibold cursor-pointer"
                          >
                            Coba Jawab Lagi
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            onCompleteGrid(activeTile.number);
                            closeTile();
                          }}
                          className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs cursor-pointer"
                        >
                          Lanjut Langkah Berikutnya
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
