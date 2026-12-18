import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Link2,
  MessageSquare,
  PlayCircle,
  Printer,
  QrCode,
  Search,
  Video,
  X,
} from 'lucide-react';
import { UnesaLogo } from '../components/BrandAssets';
import { QrCodeSvg } from '../components/QrCodeSvg';
import { BARCODE_CASES } from '../data/educationalData';
import { BarcodeCase } from '../types';
import { loadCustomCaseVideos, saveCustomCaseVideo } from '../utils/storage';

interface CasesBarcodePageProps {
  customLogo: string | null;
}

type CategoryFilter = 'Semua' | 'Video Kasus Nyata' | 'Kasus Sekolah' | 'Kasus Digital';

function extractYoutubeId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    if (url.hostname.includes('youtu.be')) {
      const id = url.pathname.replace('/', '').split('/')[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    const vParam = url.searchParams.get('v');
    if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) return vParam;
    const parts = url.pathname.split('/');
    const embedIdx = parts.findIndex((p) => p === 'embed' || p === 'shorts');
    if (embedIdx >= 0 && parts[embedIdx + 1]) {
      const id = parts[embedIdx + 1];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
  } catch {
    return null;
  }
  return null;
}

export const CasesBarcodePage: React.FC<CasesBarcodePageProps> = ({ customLogo }) => {
  const [category, setCategory] = useState<CategoryFilter>('Semua');
  const [codeQuery, setCodeQuery] = useState('');
  const [scanCase, setScanCase] = useState<BarcodeCase | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [hasWatchedVideo, setHasWatchedVideo] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const [printStickerCase, setPrintStickerCase] = useState<BarcodeCase | null>(null);

  const [customVideos, setCustomVideos] = useState<Record<string, string>>(() =>
    loadCustomCaseVideos(),
  );
  const [showVideoEdit, setShowVideoEdit] = useState(false);
  const [videoInput, setVideoInput] = useState('');
  const [videoEditError, setVideoEditError] = useState('');

  const filtered = BARCODE_CASES.filter((item) => {
    const matchCategory = category === 'Semua' || item.category === category;
    const q = codeQuery.trim().toUpperCase();
    const matchCode = !q || item.id.includes(q) || item.title.toUpperCase().includes(q);
    return matchCategory && matchCode;
  });

  const getActiveVideo = (item: BarcodeCase) => {
    const customUrl = customVideos[item.id];
    if (customUrl) {
      const parsedId = extractYoutubeId(customUrl);
      if (parsedId) {
        return { youtubeId: parsedId, youtubeUrl: customUrl };
      }
    }
    return { youtubeId: item.youtubeId, youtubeUrl: item.youtubeUrl };
  };

  const startScanSimulation = (item: BarcodeCase) => {
    setScanCase(item);
    setHasWatchedVideo(false);
    setAnswers({});
    setChecked(false);
    setShowVideoEdit(false);
    setVideoEditError('');
    setVideoInput(customVideos[item.id] || item.youtubeUrl);
    setIsScanning(true);
    window.setTimeout(() => {
      setIsScanning(false);
    }, 900);
  };

  const handleQuickCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = codeQuery.trim().toUpperCase();
    const found = BARCODE_CASES.find((c) => c.id === q);
    if (found) {
      startScanSimulation(found);
    }
  };

  const handleSaveCustomVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scanCase) return;
    const id = extractYoutubeId(videoInput);
    if (!id) {
      setVideoEditError('Tautan YouTube tidak valid. Contoh: https://youtu.be/B78xDR_FAWQ');
      return;
    }
    const updated = saveCustomCaseVideo(scanCase.id, videoInput.trim());
    setCustomVideos(updated);
    setVideoEditError('');
    setShowVideoEdit(false);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header + Filters + Quick Code */}
      <div className="no-print rounded-2xl bg-[#1B2F4E]/90 border border-sky-300/15 p-5 sm:p-6 space-y-4 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-50">
              Bank Barcode Video Kasus Perundungan Nyata
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Pindai kartu QR di matras untuk menonton video kasus bullying nyata terlebih dahulu, lalu kerjakan 2 soal Sila ke-2 berdasarkan pengamatan video.
            </p>
          </div>

          <form onSubmit={handleQuickCodeSubmit} className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={codeQuery}
                onChange={(e) => setCodeQuery(e.target.value)}
                placeholder="Ketik kode (mis. QR-KASUS-01)"
                className="pl-9 pr-3 py-2 rounded-xl bg-[#0F1D32] border border-sky-300/20 text-xs sm:text-sm text-slate-100 placeholder:text-slate-400 font-mono focus:outline-none focus:border-amber-400 w-56 sm:w-64"
              />
            </div>
            <button
              type="submit"
              className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm cursor-pointer whitespace-nowrap"
            >
              Scan Kode
            </button>
          </form>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['Semua', 'Video Kasus Nyata', 'Kasus Sekolah', 'Kasus Digital'] as CategoryFilter[]).map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  category === cat
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-[#101F36] text-slate-300 hover:text-white border border-sky-300/15'
                }`}
              >
                {cat}
              </button>
            ),
          )}
        </div>
      </div>

      {/* 4 QR Video Case Cards */}
      <div className="no-print grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((item) => {
          const { youtubeId } = getActiveVideo(item);
          return (
            <article
              key={item.id}
              className="rounded-2xl bg-[#1B2F4E]/90 border border-sky-300/15 p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-lg"
            >
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <div className="bg-white p-2 rounded-xl shadow-sm shrink-0 self-center sm:self-start">
                  <QrCodeSvg value={item.id} size={96} />
                </div>
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2 text-xs text-amber-300 font-semibold">
                    <span className="font-mono">{item.id}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                  </div>
                  <h2 className="font-display text-base sm:text-lg font-bold text-slate-50 leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-xs text-slate-300 flex items-center gap-1.5">
                    <Video className="w-3.5 h-3.5 text-rose-300 shrink-0" />
                    <span>Video Kasus YouTube ({youtubeId}) · 2 Soal Setelah Menonton</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-sky-300/15">
                <button
                  type="button"
                  onClick={() => startScanSimulation(item)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm cursor-pointer whitespace-nowrap"
                >
                  <PlayCircle className="w-4 h-4" />
                  Simulasi Scan &amp; Tonton Video
                </button>
                <button
                  type="button"
                  onClick={() => setPrintStickerCase(item)}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#0F1D32] hover:bg-[#102644] text-slate-200 border border-sky-300/20 text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-4 h-4 text-amber-300" />
                  Cetak Stiker Barcode
                </button>
              </div>
            </article>
          );
        })}

        {filtered.length === 0 && (
          <div className="md:col-span-2 rounded-2xl bg-[#1B2F4E]/80 border border-sky-300/15 p-8 text-center text-sm text-slate-300">
            Tidak ada kartu kasus yang cocok dengan pencarian kode tersebut.
          </div>
        )}
      </div>

      {/* Modal Hasil Scan: Video First -> Then Questions */}
      {scanCase && (
        <div
          className="no-print fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setScanCase(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="max-w-2xl w-full bg-[#1B2F4E] border border-amber-300/30 rounded-2xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-sky-300/15">
              <div>
                <p className="text-xs font-mono text-amber-300 font-semibold">
                  {scanCase.id} · {scanCase.sourceLabel}
                </p>
                <h2 className="font-display text-lg sm:text-xl font-bold text-slate-50 mt-0.5">
                  {scanCase.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setScanCase(null)}
                className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isScanning ? (
              <div className="py-12 flex flex-col items-center justify-center space-y-4">
                <div className="relative bg-white p-3 rounded-2xl overflow-hidden shadow-lg">
                  <QrCodeSvg value={scanCase.id} size={132} />
                  <div className="scan-beam absolute inset-x-0 h-1.5 bg-amber-400 shadow-[0_0_12px_#F59E0B]" />
                </div>
                <p className="text-sm font-semibold text-amber-200">
                  Memindai Kartu Video Kasus {scanCase.id}...
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-5">
                {(() => {
                  const { youtubeId, youtubeUrl } = getActiveVideo(scanCase);
                  return (
                    <div className="p-4 rounded-xl bg-[#101F36] border border-sky-300/20 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
                          <Video className="w-4 h-4" />
                          Langkah 1: Tonton Video Kasus Nyata
                        </span>
                        <div className="flex items-center gap-2">
                          <a
                            href={youtubeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-400/30 text-xs font-semibold"
                          >
                            Buka di YouTube
                            <ExternalLink className="w-3 h-3" />
                          </a>
                          <button
                            type="button"
                            onClick={() => setShowVideoEdit((v) => !v)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1B2F4E] hover:bg-white/10 text-slate-200 border border-sky-300/20 text-xs font-medium cursor-pointer"
                          >
                            <Link2 className="w-3 h-3" />
                            Ganti Video
                          </button>
                        </div>
                      </div>

                      {showVideoEdit && (
                        <form
                          onSubmit={handleSaveCustomVideo}
                          className="p-3 rounded-xl bg-[#1B2F4E] border border-amber-300/30 space-y-2"
                        >
                          <label className="block text-xs text-slate-200 font-medium">
                            Tempel Link YouTube Video Kasus untuk {scanCase.id}:
                          </label>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={videoInput}
                              onChange={(e) => setVideoInput(e.target.value)}
                              placeholder="https://youtu.be/..."
                              className="flex-1 px-3 py-1.5 rounded-lg bg-[#0F1D32] border border-sky-300/20 text-xs text-slate-100 focus:outline-none focus:border-amber-400"
                            />
                            <button
                              type="submit"
                              className="px-3 py-1.5 rounded-lg bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer"
                            >
                              Simpan
                            </button>
                          </div>
                          {videoEditError && (
                            <p className="text-xs text-rose-300">{videoEditError}</p>
                          )}
                        </form>
                      )}

                      <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-950 border border-sky-300/20">
                        <iframe
                          src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
                          title={scanCase.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full"
                        />
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed">
                        {scanCase.videoInstruction}
                      </p>

                      {!hasWatchedVideo && (
                        <button
                          type="button"
                          onClick={() => setHasWatchedVideo(true)}
                          className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-colors cursor-pointer"
                        >
                          Saya Sudah Menonton Video — Lanjut Kerjakan Soal
                        </button>
                      )}
                    </div>
                  );
                })()}

                {/* Step 2: 2 Multiple Choice Questions Unlocked After Video */}
                {hasWatchedVideo && (
                  <>
                    <div className="space-y-4">
                      <p className="text-xs font-bold text-emerald-300">
                        Langkah 2: Jawab 2 Soal Berdasarkan Video Kasus Nyata
                      </p>
                      {scanCase.questions.map((q, qIdx) => (
                        <div
                          key={qIdx}
                          className="p-4 rounded-xl bg-[#101F36]/70 border border-sky-300/15 space-y-2.5"
                        >
                          <p className="text-sm font-semibold text-slate-100">
                            Soal {qIdx + 1}: {q.prompt}
                          </p>
                          <div className="space-y-2">
                            {q.options.map((opt, oIdx) => {
                              const selected = answers[qIdx] === oIdx;
                              const isCorrect = oIdx === q.correctIndex;
                              let cls =
                                'bg-[#1B2F4E] border-sky-300/20 text-slate-200 hover:border-amber-300/50';
                              if (checked) {
                                if (isCorrect) {
                                  cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-100';
                                } else if (selected && !isCorrect) {
                                  cls = 'bg-rose-500/20 border-rose-400 text-rose-100';
                                }
                              } else if (selected) {
                                cls = 'bg-amber-400/20 border-amber-300 text-amber-100';
                              }
                              return (
                                <button
                                  key={oIdx}
                                  type="button"
                                  disabled={checked}
                                  onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                                  className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm flex items-start gap-2.5 cursor-pointer ${cls}`}
                                >
                                  <span className="font-mono font-bold">
                                    {String.fromCharCode(65 + oIdx)}.
                                  </span>
                                  <span>{opt}</span>
                                </button>
                              );
                            })}
                          </div>
                          {checked && (
                            <p className="text-xs text-emerald-200 pt-1">
                              Pembahasan Sila ke-2: {q.explanation}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>

                    {!checked ? (
                      <button
                        type="button"
                        disabled={answers[0] === undefined || answers[1] === undefined}
                        onClick={() => setChecked(true)}
                        className="w-full py-2.5 rounded-xl bg-amber-400 disabled:opacity-40 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer"
                      >
                        Periksa 2 Jawaban Video
                      </button>
                    ) : (
                      <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-400/35 flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        <div className="text-xs sm:text-sm text-emerald-100">
                          <p className="font-bold">
                            Bagus! Kamu telah menganalisis video kasus nyata berdasarkan Sila ke-2 Pancasila.
                          </p>
                        </div>
                      </div>
                    )}

                    {/* 1 Discussion Prompt */}
                    <div className="p-4 rounded-xl bg-amber-400/10 border border-amber-300/30 flex items-start gap-3">
                      <MessageSquare className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-amber-100 leading-relaxed">
                        {scanCase.discussionPrompt}
                      </p>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal & Print-Ready Sticker */}
      {printStickerCase && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 print:static print:bg-white print:p-0"
          onClick={() => setPrintStickerCase(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="max-w-md w-full bg-[#1B2F4E] border border-sky-300/20 rounded-2xl p-6 space-y-5 shadow-2xl print:bg-white print:border-none print:shadow-none print:p-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="no-print flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-slate-50">
                Pratinjau Cetak Stiker Barcode Video
              </h3>
              <button
                type="button"
                onClick={() => setPrintStickerCase(null)}
                className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Clean White Sticker Card */}
            <div className="print-surface bg-white text-slate-900 rounded-2xl border-2 border-amber-500 p-5 space-y-4">
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <UnesaLogo size="sm" customLogo={customLogo} />
                <div className="text-right">
                  <p className="text-[11px] font-bold text-amber-700">PANCASILA EDUMATRIX</p>
                  <p className="text-xs font-mono font-bold text-slate-900">
                    {printStickerCase.id}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-1.5 border border-slate-300 rounded-xl shrink-0 bg-white">
                  <QrCodeSvg value={getActiveVideo(printStickerCase).youtubeUrl} size={108} />
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold text-slate-500">
                    {printStickerCase.category}
                  </p>
                  <h4 className="font-display font-bold text-sm text-slate-900 leading-snug">
                    {printStickerCase.title}
                  </h4>
                  <p className="text-[11px] text-slate-600">
                    Scan QR untuk menonton video kasus nyata lalu kerjakan soal Sila ke-2.
                  </p>
                </div>
              </div>
            </div>

            <div className="no-print flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setPrintStickerCase(null)}
                className="px-4 py-2 rounded-xl border border-sky-300/20 text-slate-200 text-sm cursor-pointer"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Cetak Stiker Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
