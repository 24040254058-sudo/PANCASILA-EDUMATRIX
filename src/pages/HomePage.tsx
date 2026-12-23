import React from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Headphones,
  HeartHandshake,
  MessageCircle,
  Package,
  Play,
  QrCode,
  ShieldAlert,
} from 'lucide-react';
import { GameIllustration } from '../components/BrandAssets';
import { TabId } from '../types';

interface HomePageProps {
  onNavigate: (tab: TabId) => void;
  onOpenOrderModal: () => void;
  onOpenLightbox: (imgUrl: string) => void;
  customIllustration: string | null;
  onIllustrationChange: (dataUrl: string | null) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenOrderModal,
  onOpenLightbox,
  customIllustration,
  onIllustrationChange,
}) => {
  return (
    <div className="space-y-12 pb-12">
      {/* HERO 2 KOLOM */}
      <section className="hero-radial-glow rounded-3xl border border-sky-300/15 bg-[#1B2F4E]/75 p-6 sm:p-10 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#E5B84B]/15 border border-[#E5B84B]/35 text-[#F6D37A] text-xs font-semibold tracking-wide">
                <Award className="w-3.5 h-3.5" />
                <span>Inovasi Media PPKn SD · UNESA</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight text-slate-50 [text-wrap:balance]">
                Belajar Sila ke-2 Pancasila Sambil Melangkah &amp; Berempati di Matras Kelas
              </h1>

              <p className="text-base text-slate-200 leading-relaxed">
                <span className="font-semibold text-amber-200">Pancasila Edumatrix — Grid Empathy Walk</span> mengajak siswa Sekolah Dasar memahami nilai{' '}
                <span className="italic text-slate-100">“Kemanusiaan yang Adil dan Beradab”</span> tanpa ceramah membosankan. Anak bergerak aktif di atas 10 kotak matras fisik, mendengarkan suara dialog anak melalui simulasi audio, memindai QR video kasus nyata, hingga mengumpulkan evaluasi di Dashboard Siswa &amp; Guru.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('mainkan')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm shadow-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-current" />
                Coba Gratis Grid 1–3
              </button>
              <button
                type="button"
                onClick={() => onNavigate('dashboard-siswa')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0F1D32]/90 hover:bg-[#102644] text-slate-100 border border-sky-300/25 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <ClipboardCheck className="w-4 h-4 text-amber-300" />
                Mulai Kuis Siswa
              </button>
              <button
                type="button"
                onClick={onOpenOrderModal}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 border border-emerald-400/35 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                Pesan Paket via WhatsApp
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <GameIllustration
              srcOverride={customIllustration}
              onImageChange={onIllustrationChange}
              onOpenLightbox={onOpenLightbox}
              caption="Komponen fisik di ruang kelas: matras puzzle 10 grid di lantai, earphone untuk Empathy Walk Audio, kartu barcode video kasus, serta papan POIN dan SOAL yang dipandu langsung oleh guru."
            />
          </div>
        </div>
      </section>

      {/* BAGIAN URGENSI & DATA */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 rounded-2xl bg-[#1B2F4E]/90 border border-sky-300/15 p-6 sm:p-8 flex flex-col justify-between shadow-lg">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-rose-300 text-xs font-semibold tracking-wide">
              <ShieldAlert className="w-4 h-4" />
              <span>Urgensi Pencegahan Dini Perundungan</span>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="font-display text-5xl sm:text-6xl font-extrabold text-amber-300 tabular-nums">
                641
              </span>
              <span className="text-sm font-semibold text-slate-200">
                Kasus Kekerasan di Satuan Pendidikan (2025)
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Berdasarkan data gabungan <span className="font-semibold text-slate-100">KPAI dan JPPI tahun 2025</span>, ratusan kasus kekerasan dan perundungan masih terjadi di lingkungan sekolah. Pencegahan sejak bangku SD sangat krusial agar ejekan kecil tidak berubah menjadi luka psikologis mendalam.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-sky-300/15 flex items-center justify-between text-xs text-slate-300">
            <span>Fokus: Sila ke-2 Pancasila</span>
            <button
              type="button"
              onClick={() => onNavigate('kasus-barcode')}
              className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-semibold cursor-pointer"
            >
              Lihat Video Kasus &amp; Barcode <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl bg-[#1B2F4E]/90 border border-sky-300/15 p-6 sm:p-8 flex flex-col justify-between shadow-lg">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-50">
              Mengapa Metode Grid Empathy Walk Efektif untuk Siswa SD?
            </h2>
            <p className="text-sm text-slate-300 mt-1.5">
              Menggabungkan gerak fisik kinestetik di matras 10 grid, dialog suara anak korban &amp; saksi, video kasus nyata, serta evaluasi digital yang terukur.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
              <div className="p-4 rounded-xl bg-[#101F36]/80 border border-sky-300/15 space-y-2">
                <HeartHandshake className="w-5 h-5 text-amber-300" />
                <h3 className="text-sm font-bold text-slate-100">Empati Tanpa Meniru Pelaku</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Siswa hanya memerankan Korban dan Saksi Penolong agar tumbuh kepekaan hati tanpa mempraktikkan kata kasar.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#101F36]/80 border border-sky-300/15 space-y-2">
                <Headphones className="w-5 h-5 text-sky-300" />
                <h3 className="text-sm font-bold text-slate-100">Simulasi Suara Anak</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Dialog suara anak SD berbahasa Indonesia dengan naskah tersorot &amp; tombol tenang jika siswa merasa tersentuh.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#101F36]/80 border border-sky-300/15 space-y-2">
                <QrCode className="w-5 h-5 text-emerald-300" />
                <h3 className="text-sm font-bold text-slate-100">QR Video Kasus Nyata</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Scan QR menayangkan video kasus bullying nyata terlebih dahulu sebelum siswa mengerjakan soal analisis Sila ke-2.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAKET BUNDLING FISIK + DIGITAL */}
      <section className="rounded-3xl bg-[#1B2F4E]/90 border border-amber-300/25 p-6 sm:p-10 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-amber-300 text-xs font-semibold">
              <Package className="w-4 h-4" />
              <span>Paket Bundling Media Pembelajaran Fisik + Digital</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-50">
              Siap Pakai untuk 1 Kelas SD — Matras 10 Grid &amp; Kode Website
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Dirancang agar guru PPKn atau wali kelas bisa langsung menggelar praktik Empathy Walk di lantai kelas dan memantau hasilnya secara digital sepanjang tahun ajaran.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                '10 Kotak Matras Puzzle Edukasi',
                '10 Stiker Matras & Barcode Video Kasus',
                '1 Earphone Nyaman untuk Siswa SD',
                '5 Poin Bintang Fisik & Papan Guru',
                'Kode Akses Website Penuh 1 Tahun',
                'Gratis Panduan & Template RPP PPKn',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#101F36] border border-amber-300/30 p-6 sm:p-7 space-y-5">
            <div>
              <p className="text-xs text-slate-300">Investasi Media Pembelajaran</p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-display text-4xl font-extrabold text-amber-300 tabular-nums">
                  Rp235.000
                </span>
                <span className="text-sm text-slate-300">/ paket</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Sudah termasuk akses penuh Grid 1–10, Simulasi Audio 1–4, dan Dashboard Guru. Info WA: <span className="font-mono text-emerald-300">0895-1651-1217</span>.
              </p>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={onOpenOrderModal}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                Pesan Paket via WhatsApp (0895-1651-1217)
              </button>
              <button
                type="button"
                onClick={() => onNavigate('panduan-guru')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-sky-300/20 text-slate-200 hover:bg-white/5 text-sm font-medium transition-colors cursor-pointer"
              >
                Baca Panduan Guru Terlebih Dahulu
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
