import { INITIAL_SIMULATED_ATTEMPTS } from '../data/educationalData';
import { StudentAttempt } from '../types';

const KEYS = {
  ATTEMPTS: 'edumatrix_attempts_v1',
  UNLOCKED: 'edumatrix_unlocked_v1',
  GRID_DONE: 'edumatrix_grid_done_v1',
  STARS: 'edumatrix_stars_v1',
  CUSTOM_LOGO: 'edumatrix_custom_logo_v1',
  CUSTOM_ILLUSTRATION: 'edumatrix_custom_illu_v1',
};

export const SYNC_EVENT_NAME = 'edumatrix:data-sync';

function emitSync() {
  window.dispatchEvent(new CustomEvent(SYNC_EVENT_NAME));
}

export function loadAttempts(): StudentAttempt[] {
  try {
    const raw = localStorage.getItem(KEYS.ATTEMPTS);
    if (!raw) {
      localStorage.setItem(KEYS.ATTEMPTS, JSON.stringify(INITIAL_SIMULATED_ATTEMPTS));
      return INITIAL_SIMULATED_ATTEMPTS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return INITIAL_SIMULATED_ATTEMPTS;
}

export function saveAttempt(attempt: StudentAttempt): StudentAttempt[] {
  const current = loadAttempts();
  const existingIdx = current.findIndex((item) => item.id === attempt.id);
  const next =
    existingIdx >= 0
      ? current.map((item, idx) => (idx === existingIdx ? attempt : item))
      : [attempt, ...current];
  try {
    localStorage.setItem(KEYS.ATTEMPTS, JSON.stringify(next));
    emitSync();
  } catch {
    // ignore quota errors
  }
  return next;
}

export function resetSimulatedAttempts(): StudentAttempt[] {
  try {
    localStorage.setItem(KEYS.ATTEMPTS, JSON.stringify(INITIAL_SIMULATED_ATTEMPTS));
    emitSync();
  } catch {
    // ignore
  }
  return INITIAL_SIMULATED_ATTEMPTS;
}

export function loadUnlocked(): boolean {
  try {
    return localStorage.getItem(KEYS.UNLOCKED) === 'true';
  } catch {
    return false;
  }
}

export function saveUnlocked(val: boolean): void {
  try {
    localStorage.setItem(KEYS.UNLOCKED, val ? 'true' : 'false');
    emitSync();
  } catch {
    // ignore
  }
}

export function loadCompletedGrids(): number[] {
  try {
    const raw = localStorage.getItem(KEYS.GRID_DONE);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCompletedGrids(grids: number[]): void {
  try {
    localStorage.setItem(KEYS.GRID_DONE, JSON.stringify(grids));
    emitSync();
  } catch {
    // ignore
  }
}

export function loadCustomLogo(): string | null {
  try {
    return localStorage.getItem(KEYS.CUSTOM_LOGO);
  } catch {
    return null;
  }
}

export function saveCustomLogo(dataUrl: string | null): void {
  try {
    if (dataUrl) {
      localStorage.setItem(KEYS.CUSTOM_LOGO, dataUrl);
    } else {
      localStorage.removeItem(KEYS.CUSTOM_LOGO);
    }
    emitSync();
  } catch {
    // ignore
  }
}

export function loadCustomIllustration(): string | null {
  try {
    return localStorage.getItem(KEYS.CUSTOM_ILLUSTRATION);
  } catch {
    return null;
  }
}

const KEYS_VIDEO_OVERRIDE = 'edumatrix_case_videos_v1';

export function loadCustomCaseVideos(): Record<string, string> {
  try {
    const raw = localStorage.getItem(KEYS_VIDEO_OVERRIDE);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveCustomCaseVideo(caseId: string, youtubeUrlOrId: string): Record<string, string> {
  const current = loadCustomCaseVideos();
  const next = { ...current };
  if (youtubeUrlOrId.trim()) {
    next[caseId] = youtubeUrlOrId.trim();
  } else {
    delete next[caseId];
  }
  try {
    localStorage.setItem(KEYS_VIDEO_OVERRIDE, JSON.stringify(next));
    emitSync();
  } catch {
    // ignore
  }
  return next;
}

export function saveCustomIllustration(dataUrl: string | null): void {
  try {
    if (dataUrl) {
      localStorage.setItem(KEYS.CUSTOM_ILLUSTRATION, dataUrl);
    } else {
      localStorage.removeItem(KEYS.CUSTOM_ILLUSTRATION);
    }
    emitSync();
  } catch {
    // ignore
  }
}

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportAttemptsCSV(attempts: StudentAttempt[]): void {
  const headers = [
    'ID',
    'Nama Siswa',
    'Kelas',
    'No Absen',
    'Jenis Evaluasi',
    'Paket Soal',
    'Tanggal',
    'Skor',
    'Benar',
    'Salah',
    'Total Soal',
    'Bintang',
    'Perasaan (Refleksi)',
    'Pemahaman Perundungan',
    'Keberanian Melapor',
    'Pesan Rahasia untuk Guru',
  ];

  const rows = attempts.map((a) => [
    a.id,
    a.studentName,
    a.className,
    a.absentNumber || '-',
    a.evalType,
    a.packageLabel,
    new Date(a.completedAt).toLocaleString('id-ID'),
    a.score,
    a.correctCount,
    a.wrongCount,
    a.totalQuestions,
    a.starsEarned,
    a.reflection?.feeling ?? 'Belum diisi',
    a.reflection?.understanding ?? 'Belum diisi',
    a.reflection?.reportCourage ?? 'Belum diisi',
    a.reflection?.secretNote ?? '',
  ]);

  const csvContent =
    '\uFEFF' +
    [headers, ...rows]
      .map((row) => row.map(escapeCsvCell).join(','))
      .join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `rekap-pancasila-edumatrix-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
