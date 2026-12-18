import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  HeartHandshake,
  Printer,
  RotateCcw,
  Star,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { UnesaLogo } from '../components/BrandAssets';
import { getQuestionsForPackage, QUIZ_PACKAGES } from '../data/educationalData';
import {
  EvalType,
  FeelingOption,
  QuizPackageId,
  QuizQuestion,
  ReportCourageOption,
  StudentAnswerDetail,
  StudentAttempt,
  UnderstandingOption,
} from '../types';
import { saveAttempt } from '../utils/storage';

interface StudentDashboardPageProps {
  customLogo: string | null;
}

type Stage = 1 | 2 | 3;

export const StudentDashboardPage: React.FC<StudentDashboardPageProps> = ({ customLogo }) => {
  const [stage, setStage] = useState<Stage>(1);

  // Stage 1: Identity & Setup
  const [studentName, setStudentName] = useState('');
  const [classPreset, setClassPreset] = useState('Kelas 5');
  const [classCustom, setClassCustom] = useState('');
  const [absentNumber, setAbsentNumber] = useState('');
  const [evalType, setEvalType] = useState<EvalType>('Pre-Test');
  const [packageId, setPackageId] = useState<QuizPackageId>('lengkap-10');
  const [identityError, setIdentityError] = useState('');

  // Stage 2: Quiz State
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});

  // Stage 3: Results & Reflection
  const [completedAttempt, setCompletedAttempt] = useState<StudentAttempt | null>(null);
  const [feeling, setFeeling] = useState<FeelingOption>('Senang & Semangat');
  const [understanding, setUnderstanding] = useState<UnderstandingOption>('Sangat Paham');
  const [reportCourage, setReportCourage] = useState<ReportCourageOption>('Berani Melapor');
  const [secretNote, setSecretNote] = useState('');
  const [reflectionSaved, setReflectionSaved] = useState(false);

  const resolvedClass = classCustom.trim() || classPreset;

  const handleStartQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) {
      setIdentityError('Nama lengkap siswa wajib diisi sebelum mulai mengerjakan.');
      return;
    }
    setIdentityError('');
    const qList = getQuestionsForPackage(packageId);
    setQuestions(qList);
    setCurrentIdx(0);
    setSelectedAnswers({});
    setCompletedAttempt(null);
    setReflectionSaved(false);
    setStage(2);
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const allAnswered = questions.length > 0 && answeredCount === questions.length;

  const handleSubmitQuiz = () => {
    if (!allAnswered) return;

    const details: StudentAnswerDetail[] = questions.map((q, idx) => {
      const selectedIndex = selectedAnswers[idx] ?? 0;
      const isCorrect = selectedIndex === q.correctIndex;
      return {
        questionId: q.id,
        prompt: q.prompt,
        options: q.options,
        selectedIndex,
        correctIndex: q.correctIndex,
        isCorrect,
        explanation: q.explanation,
      };
    });

    const correctCount = details.filter((d) => d.isCorrect).length;
    const wrongCount = details.length - correctCount;
    const score = Math.round((correctCount / details.length) * 100);
    const starsEarned = score >= 85 ? 5 : score >= 70 ? 4 : score >= 50 ? 3 : 2;

    const attempt: StudentAttempt = {
      id: `SISWA-${Date.now()}`,
      studentName: studentName.trim(),
      className: resolvedClass,
      absentNumber: absentNumber.trim(),
      evalType,
      packageId,
      packageLabel: QUIZ_PACKAGES[packageId].label,
      score,
      correctCount,
      wrongCount,
      totalQuestions: details.length,
      starsEarned,
      completedAt: new Date().toISOString(),
      answers: details,
    };

    saveAttempt(attempt);
    setCompletedAttempt(attempt);
    setStage(3);
  };

  const handleSaveReflection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!completedAttempt) return;
    const updated: StudentAttempt = {
      ...completedAttempt,
      reflection: {
        feeling,
        understanding,
        reportCourage,
        secretNote: secretNote.trim(),
        submittedAt: new Date().toISOString(),
      },
    };
    saveAttempt(updated);
    setCompletedAttempt(updated);
    setReflectionSaved(true);
  };

  const handleResetForNextStudent = () => {
    setStage(1);
    setStudentName('');
    setAbsentNumber('');
    setSecretNote('');
    setSelectedAnswers({});
    setCompletedAttempt(null);
    setReflectionSaved(false);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Stepper Header */}
      <div className="no-print rounded-2xl bg-[#1B2F4E]/90 border border-sky-300/15 p-5 sm:p-6 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-50">
              Dashboard Siswa — Kuis Evaluasi &amp; Refleksi Empati
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              Hasil kuis dan refleksi tersimpan otomatis dan langsung muncul di Dashboard Guru.
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {[
              { step: 1 as Stage, label: '1. Identitas' },
              { step: 2 as Stage, label: '2. Kerjakan Soal' },
              { step: 3 as Stage, label: '3. Hasil & Lencana' },
            ].map((item) => {
              const active = stage === item.step;
              const done = stage > item.step;
              return (
                <div
                  key={item.step}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border whitespace-nowrap ${
                    active
                      ? 'bg-amber-400 text-slate-950 border-amber-300'
                      : done
                        ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/35'
                        : 'bg-[#101F36] text-slate-400 border-sky-300/15'
                  }`}
                >
                  {item.label}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* TAHAP 1: FORM IDENTITAS */}
      {stage === 1 && (
        <form
          onSubmit={handleStartQuiz}
          className="no-print max-w-3xl mx-auto rounded-3xl bg-[#1B2F4E]/90 border border-sky-300/15 p-6 sm:p-8 space-y-6 shadow-xl"
        >
          <div className="flex items-center gap-3 border-b border-sky-300/15 pb-4">
            <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-300/30 flex items-center justify-center text-amber-300">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-50">
                Tahap 1: Isi Identitas Siswa
              </h2>
              <p className="text-xs text-slate-300">
                Lengkapi namamu terlebih dahulu sebelum mengerjakan soal.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="student-name" className="block text-xs font-semibold text-slate-200 mb-1.5">
                Nama Lengkap Siswa *
              </label>
              <input
                id="student-name"
                type="text"
                value={studentName}
                onChange={(e) => {
                  setStudentName(e.target.value);
                  setIdentityError('');
                }}
                placeholder="Contoh: Arkananta Putra"
                className="w-full px-4 py-2.5 rounded-xl bg-[#0F1D32] border border-sky-300/20 text-sm text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-amber-400"
              />
              {identityError && <p className="text-xs text-rose-300 mt-1.5">{identityError}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-200 mb-1.5">Pilih Kelas</label>
              <div className="grid grid-cols-4 gap-2 mb-2">
                {['Kelas 3', 'Kelas 4', 'Kelas 5', 'Kelas 6'].map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => {
                      setClassPreset(cls);
                      setClassCustom('');
                    }}
                    className={`py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                      !classCustom && classPreset === cls
                        ? 'bg-amber-400 text-slate-950 border-amber-300'
                        : 'bg-[#0F1D32] text-slate-200 border-sky-300/20'
                    }`}
                  >
                    {cls.replace('Kelas ', 'Kls ')}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={classCustom}
                onChange={(e) => setClassCustom(e.target.value)}
                placeholder="Atau ketik spesifik (mis. Kelas 5B)"
                className="w-full px-3.5 py-2 rounded-xl bg-[#0F1D32] border border-sky-300/20 text-xs text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label htmlFor="absent-number" className="block text-xs font-semibold text-slate-200 mb-1.5">
                Nomor Absen (Opsional)
              </label>
              <input
                id="absent-number"
                type="text"
                value={absentNumber}
                onChange={(e) => setAbsentNumber(e.target.value)}
                placeholder="Contoh: 07"
                className="w-full px-4 py-2.5 rounded-xl bg-[#0F1D32] border border-sky-300/20 text-sm text-slate-100 placeholder:text-slate-400 font-mono focus:outline-none focus:border-amber-400"
              />

              <label className="block text-xs font-semibold text-slate-200 mt-4 mb-1.5">
                Jenis Evaluasi
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['Pre-Test', 'Post-Test'] as EvalType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setEvalType(type)}
                    className={`py-2.5 rounded-xl text-xs font-bold border cursor-pointer ${
                      evalType === type
                        ? 'bg-amber-400 text-slate-950 border-amber-300'
                        : 'bg-[#0F1D32] text-slate-200 border-sky-300/20'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <label className="block text-xs font-semibold text-slate-200">Pilihan Paket Soal</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {Object.values(QUIZ_PACKAGES).map((pkg) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setPackageId(pkg.id)}
                  className={`text-left p-4 rounded-2xl border transition-colors cursor-pointer ${
                    packageId === pkg.id
                      ? 'bg-amber-400/15 border-amber-300 text-slate-50'
                      : 'bg-[#101F36] border-sky-300/15 text-slate-300 hover:border-sky-300/40'
                  }`}
                >
                  <p className="font-display font-bold text-sm text-amber-300">{pkg.label}</p>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{pkg.description}</p>
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm shadow-lg transition-colors cursor-pointer"
          >
            <ClipboardCheck className="w-4 h-4" />
            Mulai Mengerjakan Soal
          </button>
        </form>
      )}

      {/* TAHAP 2: PENGERJAAN SOAL LANGSUNG (TANPA STATUS BENAR/SALAH) */}
      {stage === 2 && questions.length > 0 && (
        <div className="no-print grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 rounded-3xl bg-[#1B2F4E]/90 border border-sky-300/15 p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-amber-300">
                {studentName} · {resolvedClass} · {evalType}
              </span>
              <span className="text-xs font-mono font-semibold text-slate-300 tabular-nums">
                Soal {currentIdx + 1} dari {questions.length}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2.5 rounded-full bg-[#0F1D32] overflow-hidden">
              <div
                className="h-full bg-amber-400 transition-all duration-300"
                style={{ width: `${(answeredCount / questions.length) * 100}%` }}
              />
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-lg sm:text-xl font-bold text-slate-50 leading-relaxed">
                {questions[currentIdx].prompt}
              </h2>

              <div className="space-y-3">
                {questions[currentIdx].options.map((opt, oIdx) => {
                  const isPicked = selectedAnswers[currentIdx] === oIdx;
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() =>
                        setSelectedAnswers((prev) => ({
                          ...prev,
                          [currentIdx]: oIdx,
                        }))
                      }
                      className={`w-full text-left p-4 rounded-2xl border text-sm sm:text-base transition-colors flex items-start gap-3 cursor-pointer ${
                        isPicked
                          ? 'bg-amber-400/20 border-amber-300 text-amber-100 font-semibold'
                          : 'bg-[#101F36] border-sky-300/20 text-slate-200 hover:border-sky-300/50'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                          isPicked ? 'bg-amber-400 text-slate-950' : 'bg-[#1B2F4E] text-amber-300'
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}
                      </span>
                      <span className="leading-relaxed">{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-sky-300/15">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-sky-300/20 text-slate-200 disabled:opacity-40 hover:bg-white/5 text-sm font-semibold cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Sebelumnya
              </button>

              {currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-sm cursor-pointer"
                >
                  Selanjutnya
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!allAnswered}
                  onClick={handleSubmitQuiz}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 disabled:opacity-40 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Kumpulkan Jawaban &amp; Lihat Hasil
                </button>
              )}
            </div>
          </div>

          {/* Question Navigator Panel */}
          <div className="lg:col-span-4 rounded-2xl bg-[#1B2F4E]/90 border border-sky-300/15 p-5 space-y-4 shadow-lg">
            <div>
              <h3 className="font-display text-base font-bold text-slate-100">Navigasi Nomor Soal</h3>
              <p className="text-xs text-slate-300 mt-0.5 tabular-nums">
                Terjawab: {answeredCount} / {questions.length} soal
              </p>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {questions.map((_, idx) => {
                const isDone = selectedAnswers[idx] !== undefined;
                const isCurrent = idx === currentIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-10 rounded-xl font-mono text-xs font-bold border transition-colors cursor-pointer tabular-nums ${
                      isCurrent
                        ? 'bg-amber-400 text-slate-950 border-amber-300'
                        : isDone
                          ? 'bg-sky-400/25 text-sky-100 border-sky-300/50'
                          : 'bg-[#101F36] text-slate-300 border-sky-300/15 hover:border-sky-300/40'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            {!allAnswered && (
              <p className="text-xs text-slate-300 leading-relaxed">
                Pastikan semua nomor soal sudah dipilih jawabannya sebelum menekan tombol kumpulkan jawaban.
              </p>
            )}
            <button
              type="button"
              disabled={!allAnswered}
              onClick={handleSubmitQuiz}
              className="w-full py-2.5 rounded-xl bg-amber-400 disabled:opacity-40 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm cursor-pointer"
            >
              Kumpulkan Jawaban &amp; Lihat Hasil
            </button>
          </div>
        </div>
      )}

      {/* TAHAP 3: HASIL AKHIR, RINCIAN BENAR/SALAH, REFLEKSI & LENCANA */}
      {stage === 3 && completedAttempt && (
        <div className="space-y-8">
          {/* Score Summary */}
          <div className="no-print rounded-3xl bg-[#1B2F4E]/90 border border-amber-300/25 p-6 sm:p-8 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              <div className="p-5 rounded-2xl bg-[#101F36] border border-amber-300/30 text-center">
                <p className="text-xs text-slate-300">Skor Akhir</p>
                <p className="font-display text-5xl font-extrabold text-amber-300 tabular-nums mt-1">
                  {completedAttempt.score}
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 text-center">
                <p className="text-xs text-emerald-200">Jumlah Benar</p>
                <p className="font-display text-4xl font-extrabold text-[#34D399] tabular-nums mt-1">
                  {completedAttempt.correctCount}
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-rose-500/10 border border-rose-400/30 text-center">
                <p className="text-xs text-rose-200">Jumlah Salah</p>
                <p className="font-display text-4xl font-extrabold text-[#FB7185] tabular-nums mt-1">
                  {completedAttempt.wrongCount}
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#101F36] border border-sky-300/20 text-center">
                <p className="text-xs text-slate-300">Perolehan Bintang</p>
                <div className="flex items-center justify-center gap-1 mt-2">
                  {Array.from({ length: completedAttempt.starsEarned }).map((_, idx) => (
                    <Star key={idx} className="w-6 h-6 text-amber-300 fill-amber-300" />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Reflection Form (Grid 10) */}
          <form
            onSubmit={handleSaveReflection}
            className="no-print rounded-3xl bg-[#1B2F4E]/90 border border-sky-300/15 p-6 sm:p-8 space-y-5 shadow-xl"
          >
            <div className="flex items-center gap-3">
              <HeartHandshake className="w-6 h-6 text-amber-300" />
              <div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-slate-50">
                  Refleksi Singkat (Grid 10)
                </h2>
                <p className="text-xs text-slate-300">
                  Isi perasaanmu setelah belajar hari ini agar guru bisa mendampingimu dengan lebih baik.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-200">1. Perasaan setelah belajar:</p>
                {(['Senang & Semangat', 'Tersentuh & Peduli', 'Sedih / Terharu'] as FeelingOption[]).map(
                  (opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setFeeling(opt)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium cursor-pointer flex items-center gap-2.5 ${
                        feeling === opt
                          ? 'bg-amber-400/20 border-amber-300 text-amber-100'
                          : 'bg-[#101F36] border-sky-300/15 text-slate-200'
                      }`}
                    >
                      <span className="text-lg">
                        {opt === 'Senang & Semangat' ? '😄' : opt === 'Tersentuh & Peduli' ? '🥺' : '😢'}
                      </span>
                      <span>{opt}</span>
                    </button>
                  ),
                )}
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-200">2. Pemahaman anti-perundungan:</p>
                {(['Sangat Paham', 'Cukup Paham', 'Masih Belajar'] as UnderstandingOption[]).map(
                  (opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setUnderstanding(opt)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium cursor-pointer flex items-center gap-2.5 ${
                        understanding === opt
                          ? 'bg-amber-400/20 border-amber-300 text-amber-100'
                          : 'bg-[#101F36] border-sky-300/15 text-slate-200'
                      }`}
                    >
                      <span className="text-lg">
                        {opt === 'Sangat Paham' ? '🌟' : opt === 'Cukup Paham' ? '👍' : '📘'}
                      </span>
                      <span>{opt}</span>
                    </button>
                  ),
                )}
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-200">3. Keberanian melapor ke guru:</p>
                {(
                  ['Berani Melapor', 'Butuh Ditemani Teman', 'Masih Takut'] as ReportCourageOption[]
                ).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setReportCourage(opt)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium cursor-pointer flex items-center gap-2.5 ${
                      reportCourage === opt
                        ? 'bg-amber-400/20 border-amber-300 text-amber-100'
                        : 'bg-[#101F36] border-sky-300/15 text-slate-200'
                    }`}
                  >
                    <span className="text-lg">
                      {opt === 'Berani Melapor' ? '🛡️' : opt === 'Butuh Ditemani Teman' ? '🤝' : '💬'}
                    </span>
                    <span>{opt}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="secret-note" className="block text-xs font-semibold text-slate-200 mb-1.5">
                Pesan / cerita rahasia untuk guru (Opsional)
              </label>
              <textarea
                id="secret-note"
                rows={2}
                value={secretNote}
                onChange={(e) => setSecretNote(e.target.value)}
                placeholder="Ceritakan apa pun yang kamu rasakan dengan aman di sini..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#0F1D32] border border-sky-300/20 text-sm text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              {reflectionSaved ? (
                <div className="inline-flex items-center gap-2 text-emerald-300 text-sm font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  Refleksi tersimpan &amp; tersinkron ke Dashboard Guru!
                </div>
              ) : (
                <span className="text-xs text-slate-300">
                  Klik simpan untuk menautkan refleksimu ke Lencana Digital.
                </span>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer"
              >
                <Award className="w-4 h-4" />
                Simpan Refleksi &amp; Dapatkan Lencana
              </button>
            </div>
          </form>

          {/* Digital Badge Certificate (Print-Ready White Surface) */}
          <div className="print-surface rounded-3xl bg-gradient-to-br from-[#1B2F4E] to-[#101F36] border-2 border-amber-400/60 p-6 sm:p-10 shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-amber-300/25 pb-5">
              <UnesaLogo size="lg" customLogo={customLogo} />
              <div className="text-center sm:text-right">
                <p className="text-xs font-bold text-amber-300 print-gold-accent tracking-wider uppercase">
                  Sertifikat Lencana Digital
                </p>
                <h2 className="font-display text-2xl font-extrabold text-slate-50">
                  Detektif Pancasila — Sila ke-2
                </h2>
              </div>
            </div>

            <div className="text-center space-y-2 py-2">
              <p className="text-xs sm:text-sm text-slate-300 print-muted">
                Diberikan dengan bangga kepada:
              </p>
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-amber-300">
                {completedAttempt.studentName}
              </p>
              <p className="text-sm text-slate-200">
                {completedAttempt.className}
                {completedAttempt.absentNumber ? ` · No. Absen ${completedAttempt.absentNumber}` : ''}
                {' · '}
                {completedAttempt.evalType} ({completedAttempt.packageLabel})
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 max-w-xl mx-auto text-center">
              <div className="p-3 rounded-xl bg-[#0F1D32]/80 border border-sky-300/15 print-surface">
                <p className="text-[11px] text-slate-300 print-muted">Skor Akhir</p>
                <p className="font-display text-xl font-bold text-amber-300 tabular-nums">
                  {completedAttempt.score}/100
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#0F1D32]/80 border border-sky-300/15 print-surface">
                <p className="text-[11px] text-slate-300 print-muted">Ketepatan</p>
                <p className="font-display text-xl font-bold text-emerald-300 tabular-nums">
                  {completedAttempt.correctCount}/{completedAttempt.totalQuestions} Benar
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#0F1D32]/80 border border-sky-300/15 print-surface">
                <p className="text-[11px] text-slate-300 print-muted">Tanggal</p>
                <p className="font-display text-sm font-bold text-slate-100 mt-1">
                  {new Date(completedAttempt.completedAt).toLocaleDateString('id-ID')}
                </p>
              </div>
            </div>

            <div className="no-print flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Cetak Lencana / Hasil
              </button>
              <button
                type="button"
                onClick={handleResetForNextStudent}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-sky-300/25 text-slate-200 hover:bg-white/5 text-sm font-semibold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Kerjakan Ulang untuk Siswa Berikutnya
              </button>
            </div>
          </div>

          {/* Detailed Benar / Salah Breakdown */}
          <div className="no-print rounded-3xl bg-[#1B2F4E]/90 border border-sky-300/15 p-6 sm:p-8 space-y-4 shadow-xl">
            <h3 className="font-display text-lg sm:text-xl font-bold text-slate-50">
              Rincian Jawaban (Benar / Salah) Per Nomor Soal
            </h3>
            <div className="space-y-3">
              {completedAttempt.answers.map((ans, idx) => (
                <div
                  key={ans.questionId}
                  className="p-4 rounded-2xl bg-[#101F36]/85 border border-sky-300/15 space-y-2"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-100 flex-1">
                      {idx + 1}. {ans.prompt}
                    </p>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold shrink-0 ${
                        ans.isCorrect
                          ? 'bg-emerald-500/20 text-[#34D399] border border-emerald-400/35'
                          : 'bg-rose-500/20 text-[#FB7185] border border-rose-400/35'
                      }`}
                    >
                      {ans.isCorrect ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" /> BENAR
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" /> SALAH
                        </>
                      )}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300">
                    Jawabanmu:{' '}
                    <span className={ans.isCorrect ? 'text-emerald-300 font-semibold' : 'text-rose-300 font-semibold'}>
                      {String.fromCharCode(65 + ans.selectedIndex)}. {ans.options[ans.selectedIndex]}
                    </span>
                  </p>

                  {!ans.isCorrect && (
                    <p className="text-xs text-emerald-300">
                      Kunci Jawaban:{' '}
                      <span className="font-semibold">
                        {String.fromCharCode(65 + ans.correctIndex)}. {ans.options[ans.correctIndex]}
                      </span>
                    </p>
                  )}

                  <p className="text-xs text-slate-300 leading-relaxed pt-1 border-t border-sky-300/10">
                    Nilai Pancasila: {ans.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
