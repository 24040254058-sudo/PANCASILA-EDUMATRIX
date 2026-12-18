import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Download,
  Eye,
  HeartHandshake,
  Lock,
  Printer,
  RotateCcw,
  Search,
  ShieldCheck,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { UnesaLogo } from '../components/BrandAssets';
import { TEACHER_PIN } from '../data/educationalData';
import { StudentAttempt } from '../types';
import { exportAttemptsCSV } from '../utils/storage';

interface TeacherDashboardPageProps {
  attempts: StudentAttempt[];
  onResetSimulatedData: () => void;
  customLogo: string | null;
}

export const TeacherDashboardPage: React.FC<TeacherDashboardPageProps> = ({
  attempts,
  onResetSimulatedData,
  customLogo,
}) => {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  // Table Filters
  const [searchName, setSearchName] = useState('');
  const [classFilter, setClassFilter] = useState('Semua');
  const [evalFilter, setEvalFilter] = useState<'Semua' | 'Pre-Test' | 'Post-Test'>('Semua');
  const [needsSupportOnly, setNeedsSupportOnly] = useState(false);
  const [detailAttempt, setDetailAttempt] = useState<StudentAttempt | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim().toUpperCase() === TEACHER_PIN) {
      setPinError('');
      setIsAuthorized(true);
    } else {
      setPinError('PIN belum tepat. Gunakan PIN demo: GURU123');
    }
  };

  // KPI & Analytics Calculations
  const stats = useMemo(() => {
    const total = attempts.length;
    const preList = attempts.filter((a) => a.evalType === 'Pre-Test');
    const postList = attempts.filter((a) => a.evalType === 'Post-Test');

    const avgAll = total ? Math.round(attempts.reduce((sum, a) => sum + a.score, 0) / total) : 0;
    const avgPre = preList.length
      ? Math.round(preList.reduce((sum, a) => sum + a.score, 0) / preList.length)
      : 0;
    const avgPost = postList.length
      ? Math.round(postList.reduce((sum, a) => sum + a.score, 0) / postList.length)
      : 0;

    const totalCorrect = attempts.reduce((sum, a) => sum + a.correctCount, 0);
    const totalWrong = attempts.reduce((sum, a) => sum + a.wrongCount, 0);
    const accuracyPct =
      totalCorrect + totalWrong > 0
        ? Math.round((totalCorrect / (totalCorrect + totalWrong)) * 100)
        : 0;

    const reflected = attempts.filter((a) => a.reflection);
    const braveCount = reflected.filter(
      (a) => a.reflection?.reportCourage === 'Berani Melapor',
    ).length;
    const bravePct = reflected.length ? Math.round((braveCount / reflected.length) * 100) : 0;

    // Top 3 most frequently missed questions
    const wrongTracker: Record<string, { prompt: string; wrong: number; total: number }> = {};
    for (const att of attempts) {
      for (const ans of att.answers) {
        if (!wrongTracker[ans.questionId]) {
          wrongTracker[ans.questionId] = { prompt: ans.prompt, wrong: 0, total: 0 };
        }
        wrongTracker[ans.questionId].total += 1;
        if (!ans.isCorrect) wrongTracker[ans.questionId].wrong += 1;
      }
    }
    const topWrongQuestions = Object.entries(wrongTracker)
      .map(([id, data]) => ({
        id,
        ...data,
        rate: data.total ? Math.round((data.wrong / data.total) * 100) : 0,
      }))
      .filter((item) => item.wrong > 0)
      .sort((a, b) => b.wrong - a.wrong)
      .slice(0, 3);

    // Reflection distributions
    const feelingCounts = {
      'Senang & Semangat': reflected.filter((a) => a.reflection?.feeling === 'Senang & Semangat').length,
      'Tersentuh & Peduli': reflected.filter((a) => a.reflection?.feeling === 'Tersentuh & Peduli').length,
      'Sedih / Terharu': reflected.filter((a) => a.reflection?.feeling === 'Sedih / Terharu').length,
    };

    return {
      total,
      preCount: preList.length,
      postCount: postList.length,
      avgAll,
      avgPre,
      avgPost,
      totalCorrect,
      totalWrong,
      accuracyPct,
      bravePct,
      braveCount,
      reflectedCount: reflected.length,
      topWrongQuestions,
      feelingCounts,
    };
  }, [attempts]);

  const classOptions = useMemo(() => {
    const set = new Set(attempts.map((a) => a.className));
    return ['Semua', ...Array.from(set)];
  }, [attempts]);

  const filteredAttempts = useMemo(() => {
    return attempts.filter((a) => {
      const matchName =
        !searchName.trim() ||
        a.studentName.toLowerCase().includes(searchName.trim().toLowerCase());
      const matchClass = classFilter === 'Semua' || a.className === classFilter;
      const matchEval = evalFilter === 'Semua' || a.evalType === evalFilter;
      const isNeedSupport =
        a.reflection?.feeling === 'Sedih / Terharu' ||
        a.reflection?.reportCourage === 'Masih Takut';
      const matchSupport = !needsSupportOnly || isNeedSupport;
      return matchName && matchClass && matchEval && matchSupport;
    });
  }, [attempts, searchName, classFilter, evalFilter, needsSupportOnly]);

  if (!isAuthorized) {
    return (
      <div className="py-12 flex items-center justify-center">
        <form
          onSubmit={handlePinSubmit}
          className="max-w-md w-full rounded-3xl bg-[#1B2F4E]/95 border border-sky-300/20 p-6 sm:p-8 space-y-5 shadow-2xl"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-400/15 border border-amber-300/35 flex items-center justify-center text-amber-300">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-slate-50">Dashboard Guru</h1>
              <p className="text-xs text-slate-300">
                Masukkan PIN guru untuk memantau rekap skor, benar/salah, dan refleksi siswa.
              </p>
            </div>
          </div>

          <div>
            <label htmlFor="teacher-pin" className="block text-xs font-semibold text-slate-200 mb-1.5">
              PIN Akses Guru
            </label>
            <input
              id="teacher-pin"
              type="password"
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value);
                setPinError('');
              }}
              placeholder="Masukkan PIN"
              className="w-full px-4 py-2.5 rounded-xl bg-[#0F1D32] border border-sky-300/25 text-sm text-slate-100 font-mono tracking-widest focus:outline-none focus:border-amber-400"
            />
            <p className="text-xs text-slate-300 mt-2">
              Mode Demo: gunakan PIN <span className="font-mono font-bold text-amber-300">GURU123</span>
            </p>
            {pinError && <p className="text-xs text-rose-300 mt-1.5">{pinError}</p>}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setPinInput(TEACHER_PIN)}
              className="px-4 py-2.5 rounded-xl border border-sky-300/20 text-slate-200 text-xs font-semibold hover:bg-white/5 cursor-pointer"
            >
              Isi PIN Demo
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer"
            >
              Buka Dashboard Guru
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Print-Only Official Header */}
      <div className="hidden print:block print-surface border-b-2 border-slate-800 pb-4 mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <UnesaLogo size="md" customLogo={customLogo} />
            <div>
              <h1 className="font-display text-xl font-bold">
                Laporan Evaluasi Kelas — Pancasila Edumatrix
              </h1>
              <p className="text-xs print-muted">
                Grid Empathy Walk · Sila ke-2 Pancasila &amp; Pencegahan Dini Perundungan
              </p>
            </div>
          </div>
          <p className="text-xs print-muted">
            Dicetak: {new Date().toLocaleDateString('id-ID')}
          </p>
        </div>
      </div>

      {/* Top Action Bar */}
      <div className="no-print rounded-2xl bg-[#1B2F4E]/90 border border-sky-300/15 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-lg">
        <div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-50">
            Dashboard Guru — Rekap Evaluasi &amp; Analitik Kelas
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
            Tersinkron otomatis dengan seluruh kiriman siswa dari Dashboard Siswa.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => exportAttemptsCSV(filteredAttempts)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-400/35 text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            Unduh Rekap (CSV)
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-4 h-4" />
            Cetak Laporan Kelas
          </button>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-400/30 text-rose-200 hover:bg-rose-500/15 text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Data Simulasi
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-500/20 border border-rose-400/40">
              <span className="text-xs text-rose-100">Yakin reset ke 4 data awal?</span>
              <button
                type="button"
                onClick={() => {
                  onResetSimulatedData();
                  setConfirmReset(false);
                }}
                className="px-2.5 py-1 rounded-lg bg-rose-500 text-white text-xs font-bold cursor-pointer"
              >
                Ya, Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2 py-1 rounded-lg text-slate-200 text-xs cursor-pointer"
              >
                Batal
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 4 KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="print-surface rounded-2xl bg-[#1B2F4E]/90 border border-sky-300/15 p-5 space-y-2 shadow-md">
          <div className="flex items-center justify-between text-xs text-slate-300 print-muted">
            <span>Total Siswa</span>
            <Users className="w-4 h-4 text-amber-300" />
          </div>
          <p className="font-display text-3xl font-extrabold text-slate-50 tabular-nums">
            {stats.total}
          </p>
          <p className="text-xs text-slate-300 print-muted tabular-nums">
            Pre-Test: {stats.preCount} · Post-Test: {stats.postCount}
          </p>
        </div>

        <div className="print-surface rounded-2xl bg-[#1B2F4E]/90 border border-sky-300/15 p-5 space-y-2 shadow-md">
          <div className="flex items-center justify-between text-xs text-slate-300 print-muted">
            <span>Rata-Rata Skor</span>
            <BarChart3 className="w-4 h-4 text-amber-300" />
          </div>
          <p className="font-display text-3xl font-extrabold text-amber-300 tabular-nums">
            {stats.avgAll}
          </p>
          <p className="text-xs text-slate-300 print-muted tabular-nums">
            Pre: {stats.avgPre} vs Post: {stats.avgPost}{' '}
            {stats.avgPost > stats.avgPre && (
              <span className="text-emerald-300 font-semibold">
                (+{stats.avgPost - stats.avgPre})
              </span>
            )}
          </p>
        </div>

        <div className="print-surface rounded-2xl bg-[#1B2F4E]/90 border border-sky-300/15 p-5 space-y-2 shadow-md">
          <div className="flex items-center justify-between text-xs text-slate-300 print-muted">
            <span>Rasio Ketepatan Kelas</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="font-display text-3xl font-extrabold text-[#34D399] tabular-nums">
            {stats.accuracyPct}%
          </p>
          <p className="text-xs text-slate-300 print-muted tabular-nums">
            {stats.totalCorrect} Benar · {stats.totalWrong} Salah
          </p>
        </div>

        <div className="print-surface rounded-2xl bg-[#1B2F4E]/90 border border-sky-300/15 p-5 space-y-2 shadow-md">
          <div className="flex items-center justify-between text-xs text-slate-300 print-muted">
            <span>Keberanian Melapor</span>
            <ShieldCheck className="w-4 h-4 text-sky-300" />
          </div>
          <p className="font-display text-3xl font-extrabold text-sky-300 tabular-nums">
            {stats.bravePct}%
          </p>
          <p className="text-xs text-slate-300 print-muted tabular-nums">
            {stats.braveCount} dari {stats.reflectedCount} siswa berani lapor guru
          </p>
        </div>
      </div>

      {/* CHARTS & TOP 3 WRONG QUESTIONS */}
      <div className="no-print grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Pre vs Post Chart */}
        <div className="lg:col-span-4 rounded-2xl bg-[#1B2F4E]/90 border border-sky-300/15 p-5 space-y-4 shadow-md">
          <h2 className="font-display text-base font-bold text-slate-100">
            Perbandingan Pre-Test vs Post-Test
          </h2>
          <div className="space-y-4 pt-2">
            <div>
              <div className="flex justify-between text-xs text-slate-200 mb-1.5 tabular-nums">
                <span>Rata-rata Pre-Test ({stats.preCount} siswa)</span>
                <span className="font-bold text-sky-300">{stats.avgPre}/100</span>
              </div>
              <div className="h-4 rounded-full bg-[#0F1D32] overflow-hidden">
                <div
                  className="h-full bg-sky-400 rounded-full transition-all"
                  style={{ width: `${stats.avgPre}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs text-slate-200 mb-1.5 tabular-nums">
                <span>Rata-rata Post-Test ({stats.postCount} siswa)</span>
                <span className="font-bold text-amber-300">{stats.avgPost}/100</span>
              </div>
              <div className="h-4 rounded-full bg-[#0F1D32] overflow-hidden">
                <div
                  className="h-full bg-amber-400 rounded-full transition-all"
                  style={{ width: `${stats.avgPost}%` }}
                />
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-sky-300/15">
            <h3 className="text-xs font-semibold text-slate-200 mb-2.5">Distribusi Perasaan Kelas</h3>
            <div className="space-y-2">
              {Object.entries(stats.feelingCounts).map(([label, count]) => {
                const pct = stats.reflectedCount
                  ? Math.round((count / stats.reflectedCount) * 100)
                  : 0;
                return (
                  <div key={label} className="flex items-center justify-between text-xs text-slate-300">
                    <span>{label}</span>
                    <span className="font-mono font-semibold text-slate-100 tabular-nums">
                      {count} ({pct}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Top 3 Most Missed Questions */}
        <div className="lg:col-span-8 rounded-2xl bg-[#1B2F4E]/90 border border-sky-300/15 p-5 space-y-4 shadow-md">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-slate-100">
              Analisis 3 Soal Paling Sering Salah
            </h2>
            <span className="text-xs text-slate-300">Fokus penguatan materi kelas</span>
          </div>

          {stats.topWrongQuestions.length === 0 ? (
            <p className="text-sm text-emerald-300 py-6 text-center">
              Luar biasa! Belum ada soal yang dijawab salah oleh siswa.
            </p>
          ) : (
            <div className="space-y-3">
              {stats.topWrongQuestions.map((q, idx) => (
                <div
                  key={q.id}
                  className="p-4 rounded-xl bg-[#101F36] border border-sky-300/15 space-y-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-xs sm:text-sm font-medium text-slate-100 leading-snug">
                      <span className="font-mono text-amber-300 font-bold mr-2">#{idx + 1}</span>
                      {q.prompt}
                    </p>
                    <span className="text-xs font-mono font-bold text-[#FB7185] shrink-0 tabular-nums">
                      {q.wrong}/{q.total} salah ({q.rate}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#1B2F4E] overflow-hidden">
                    <div
                      className="h-full bg-[#FB7185] rounded-full"
                      style={{ width: `${q.rate}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* FILTERS + STUDENT TABLE */}
      <div className="print-surface rounded-2xl bg-[#1B2F4E]/90 border border-sky-300/15 p-5 sm:p-6 space-y-4 shadow-lg">
        <div className="no-print flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                placeholder="Cari nama siswa..."
                className="pl-9 pr-3 py-2 rounded-xl bg-[#0F1D32] border border-sky-300/20 text-xs sm:text-sm text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-amber-400 w-52"
              />
            </div>

            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="px-3 py-2 rounded-xl bg-[#0F1D32] border border-sky-300/20 text-xs sm:text-sm text-slate-100 focus:outline-none focus:border-amber-400"
            >
              {classOptions.map((cls) => (
                <option key={cls} value={cls}>
                  {cls === 'Semua' ? 'Semua Kelas' : cls}
                </option>
              ))}
            </select>

            <select
              value={evalFilter}
              onChange={(e) => setEvalFilter(e.target.value as 'Semua' | 'Pre-Test' | 'Post-Test')}
              className="px-3 py-2 rounded-xl bg-[#0F1D32] border border-sky-300/20 text-xs sm:text-sm text-slate-100 focus:outline-none focus:border-amber-400"
            >
              <option value="Semua">Semua Jenis (Pre &amp; Post)</option>
              <option value="Pre-Test">Pre-Test</option>
              <option value="Post-Test">Post-Test</option>
            </select>
          </div>

          <button
            type="button"
            onClick={() => setNeedsSupportOnly((v) => !v)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap self-start ${
              needsSupportOnly
                ? 'bg-rose-500/25 border-rose-400 text-rose-100'
                : 'bg-[#0F1D32] border-sky-300/20 text-slate-200 hover:border-rose-400/50'
            }`}
          >
            <AlertTriangle className="w-4 h-4 text-rose-300" />
            Perlu Pendampingan
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-sky-300/20 text-slate-300 print-muted">
                <th className="py-3 pr-3 font-semibold">Nama Siswa</th>
                <th className="py-3 px-2 font-semibold">Kelas</th>
                <th className="py-3 px-2 font-semibold">Jenis</th>
                <th className="py-3 px-2 font-semibold">Paket Soal</th>
                <th className="py-3 px-2 font-semibold">Tanggal</th>
                <th className="py-3 px-2 font-semibold text-right">Skor</th>
                <th className="py-3 px-2 font-semibold text-right">Benar</th>
                <th className="py-3 px-2 font-semibold text-right">Salah</th>
                <th className="py-3 px-2 font-semibold">Refleksi</th>
                <th className="no-print py-3 pl-2 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sky-300/10">
              {filteredAttempts.map((a) => {
                const needCare =
                  a.reflection?.feeling === 'Sedih / Terharu' ||
                  a.reflection?.reportCourage === 'Masih Takut';
                return (
                  <tr key={a.id} className="hover:bg-white/[0.03]">
                    <td className="py-3 pr-3 font-semibold text-slate-100">
                      {a.studentName}
                      {a.absentNumber && (
                        <span className="text-xs text-slate-400 ml-1.5 font-mono">
                          #{a.absentNumber}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-2 text-slate-200 whitespace-nowrap">{a.className}</td>
                    <td className="py-3 px-2 text-slate-200 whitespace-nowrap">{a.evalType}</td>
                    <td className="py-3 px-2 text-slate-300 text-xs">{a.packageLabel}</td>
                    <td className="py-3 px-2 text-slate-300 text-xs tabular-nums whitespace-nowrap">
                      {new Date(a.completedAt).toLocaleDateString('id-ID')}
                    </td>
                    <td className="py-3 px-2 text-right font-mono font-bold text-amber-300 tabular-nums">
                      {a.score}
                    </td>
                    <td className="py-3 px-2 text-right font-mono font-semibold text-[#34D399] tabular-nums">
                      {a.correctCount}
                    </td>
                    <td className="py-3 px-2 text-right font-mono font-semibold text-[#FB7185] tabular-nums">
                      {a.wrongCount}
                    </td>
                    <td className="py-3 px-2 text-xs">
                      {a.reflection ? (
                        <div className="space-y-0.5">
                          <p className="text-slate-100">
                            {a.reflection.feeling === 'Senang & Semangat'
                              ? '😄'
                              : a.reflection.feeling === 'Tersentuh & Peduli'
                                ? '🥺'
                                : '😢'}{' '}
                            {a.reflection.feeling}
                          </p>
                          <p
                            className={
                              needCare ? 'text-rose-300 font-semibold' : 'text-emerald-300'
                            }
                          >
                            {a.reflection.reportCourage}
                          </p>
                        </div>
                      ) : (
                        <span className="text-slate-400">Belum diisi</span>
                      )}
                    </td>
                    <td className="no-print py-3 pl-2 text-right">
                      <button
                        type="button"
                        onClick={() => setDetailAttempt(a)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0F1D32] hover:bg-amber-400 hover:text-slate-950 text-amber-300 border border-amber-300/30 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Lihat Detail
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredAttempts.length === 0 && (
                <tr>
                  <td colSpan={10} className="py-8 text-center text-slate-300">
                    Tidak ada data siswa yang sesuai filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Detail Jawaban & Refleksi Siswa */}
      {detailAttempt && (
        <div
          className="no-print fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setDetailAttempt(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="max-w-3xl w-full bg-[#1B2F4E] border border-amber-300/30 rounded-2xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-sky-300/15 pb-4">
              <div>
                <p className="text-xs font-semibold text-amber-300">
                  Detail Jawaban &amp; Refleksi Siswa · {detailAttempt.evalType}
                </p>
                <h2 className="font-display text-xl font-bold text-slate-50 mt-0.5">
                  {detailAttempt.studentName} ({detailAttempt.className})
                </h2>
                <p className="text-xs text-slate-300 mt-0.5 tabular-nums">
                  Skor: {detailAttempt.score}/100 · {detailAttempt.correctCount} Benar ·{' '}
                  {detailAttempt.wrongCount} Salah
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDetailAttempt(null)}
                className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Reflection & Secret Note */}
            {detailAttempt.reflection && (
              <div className="p-4 rounded-2xl bg-[#101F36] border border-sky-300/20 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 block">Perasaan</span>
                    <span className="font-semibold text-slate-100">
                      {detailAttempt.reflection.feeling}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Pemahaman</span>
                    <span className="font-semibold text-slate-100">
                      {detailAttempt.reflection.understanding}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Keberanian Melapor</span>
                    <span
                      className={`font-semibold ${
                        detailAttempt.reflection.reportCourage === 'Masih Takut'
                          ? 'text-rose-300'
                          : 'text-emerald-300'
                      }`}
                    >
                      {detailAttempt.reflection.reportCourage}
                    </span>
                  </div>
                </div>

                {detailAttempt.reflection.secretNote && (
                  <div className="p-3 rounded-xl bg-[#1B2F4E] border border-amber-300/25">
                    <p className="text-[11px] font-semibold text-amber-300 mb-1">
                      Curhatan / Pesan Rahasia Siswa ke Guru:
                    </p>
                    <p className="text-sm text-slate-100 italic">
                      “{detailAttempt.reflection.secretNote}”
                    </p>
                  </div>
                )}

                {(detailAttempt.reflection.reportCourage === 'Masih Takut' ||
                  detailAttempt.reflection.feeling === 'Sedih / Terharu') && (
                  <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-400/35 flex items-start gap-2.5">
                    <HeartHandshake className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
                    <div className="text-xs text-rose-100 leading-relaxed">
                      <p className="font-bold">Catatan Pendampingan Suportif untuk Guru:</p>
                      <p className="mt-0.5">
                        Ajak siswa mengobrol empat mata secara tenang di sudut aman kelas. Dengarkan tanpa menghakimi, yakinkan bahwa melapor adalah tindakan berani, dan jaga kerahasiaan pelapor.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Question Breakdown */}
            <div className="space-y-2.5">
              <h3 className="font-display text-base font-bold text-slate-100">
                Rincian Jawaban Per Nomor
              </h3>
              {detailAttempt.answers.map((ans, idx) => (
                <div
                  key={ans.questionId}
                  className="p-3.5 rounded-xl bg-[#101F36]/80 border border-sky-300/15 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs sm:text-sm font-medium text-slate-100">
                      {idx + 1}. {ans.prompt}
                    </p>
                    {ans.isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#34D399] shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" /> BENAR
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FB7185] shrink-0">
                        <XCircle className="w-3.5 h-3.5" /> SALAH
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-300">
                    Jawaban Siswa: {String.fromCharCode(65 + ans.selectedIndex)}.{' '}
                    {ans.options[ans.selectedIndex]}
                  </p>
                  {!ans.isCorrect && (
                    <p className="text-xs text-emerald-300">
                      Kunci: {String.fromCharCode(65 + ans.correctIndex)}.{' '}
                      {ans.options[ans.correctIndex]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
