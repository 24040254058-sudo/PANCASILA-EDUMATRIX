export type TabId =
  | 'beranda'
  | 'mainkan'
  | 'simulasi-audio'
  | 'kasus-barcode'
  | 'dashboard-siswa'
  | 'dashboard-guru'
  | 'panduan-guru';

export type GridThemeId = 'anti-perundungan' | 'sejarah-pancasila';

export type QuizPackageId = 'lengkap-10' | 'anti-perundungan-6' | 'sejarah-pancasila-6';

export type EvalType = 'Pre-Test' | 'Post-Test';

export interface QuizQuestion {
  id: string;
  category: 'anti-perundungan' | 'sejarah-pancasila';
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface GridTile {
  number: number;
  shortTitle: string;
  kind: 'start' | 'scan' | 'pancasila' | 'crossroads' | 'case' | 'practice' | 'finish';
  prompt?: string;
  options?: [string, string, string, string];
  correctIndex?: number;
  explanation?: string;
  korbanStory?: string;
  saksiStory?: string;
}

export interface DialogueLine {
  speaker: string;
  roleTag: 'Pengejek' | 'Korban' | 'Saksi';
  voice: 'Puck' | 'Kore' | 'Zephyr';
  style: string;
  pitch: number;
  rateOffset: number;
  text: string;
  ttsText: string;
}

export interface AudioScenario {
  id: string;
  number: number;
  role: 'Korban' | 'Saksi';
  isFree: boolean;
  title: string;
  subtitle: string;
  silaConnection: string;
  lines: DialogueLine[];
}

export interface BarcodeCaseQuestion {
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface BarcodeCase {
  id: string;
  category: 'Video Kasus Nyata' | 'Kasus Sekolah' | 'Kasus Digital';
  title: string;
  sourceLabel: string;
  youtubeId: string;
  youtubeUrl: string;
  videoInstruction: string;
  questions: [BarcodeCaseQuestion, BarcodeCaseQuestion];
  discussionPrompt: string;
}

export interface StudentAnswerDetail {
  questionId: string;
  prompt: string;
  options: [string, string, string, string];
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  explanation: string;
}

export type FeelingOption = 'Senang & Semangat' | 'Tersentuh & Peduli' | 'Sedih / Terharu';
export type UnderstandingOption = 'Sangat Paham' | 'Cukup Paham' | 'Masih Belajar';
export type ReportCourageOption = 'Berani Melapor' | 'Butuh Ditemani Teman' | 'Masih Takut';

export interface StudentReflection {
  feeling: FeelingOption;
  understanding: UnderstandingOption;
  reportCourage: ReportCourageOption;
  secretNote: string;
  submittedAt: string;
}

export interface StudentAttempt {
  id: string;
  studentName: string;
  className: string;
  absentNumber: string;
  evalType: EvalType;
  packageId: QuizPackageId;
  packageLabel: string;
  score: number;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  starsEarned: number;
  completedAt: string;
  answers: StudentAnswerDetail[];
  reflection?: StudentReflection;
}
