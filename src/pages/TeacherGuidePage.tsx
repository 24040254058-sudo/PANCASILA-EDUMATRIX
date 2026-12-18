import React from 'react';
import {
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Ear,
  Footprints,
  GitBranch,
  Headphones,
  HeartHandshake,
  LayoutGrid,
  QrCode,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { GameIllustration } from '../components/BrandAssets';

interface TeacherGuidePageProps {
  onOpenLightbox: (imgUrl: string) => void;
  customIllustration: string | null;
  onIllustrationChange: (dataUrl: string | null) => void;
}

export const TeacherGuidePage: React.FC<TeacherGuidePageProps> = ({
  onOpenLightbox,
  customIllustration,
  onIllustrationChange,
}) => {
  return (
    <div className="space-y-8 pb-12">
      {/* Header & Visual Classroom Setup */}
      <div className="rounded-3xl bg-[#1B2F4E]/90 border border-sky-300/15 p-6 sm:p-8 shadow-xl space-y-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-50">
            Panduan Guru — Implementasi Matras Fisik &amp; Website di Kelas
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-1.5 max-w-3xl">
            Cara bermain dan langkah praktis memadukan 10 matras fisik Pancasila Edumatrix di lantai kelas dengan simulasi audio-visual earphone, kartu scan barcode, dan refleksi digital siswa.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7">
            <GameIllustration
              srcOverride={customIllustration}
              onImageChange={onIllustrationChange}
              onOpenLightbox={onOpenLightbox}
              caption="Klik gambar untuk memperbesar tata letak ruang kelas: 10 matras tersusun dengan persimpangan kanan–kiri (Korban & Saksi), stasiun earphone, dan guru memandu dengan papan POIN serta SOAL."
            />
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#101F36] border border-sky-300/15 p-5 sm:p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
                <LayoutGrid className="w-4 h-4" />
                <span>Panduan Penataan 10 Matras di Kelas</span>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-200 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-50">Susunan 10 Matras Puzzle:</strong> Pasang 3 matras awal (START, Kasus, Soal Pancasila), lalu 2 matras persimpangan kanan &amp; kiri (total terhitung 5 matras hingga persimpangan), dilanjutkan matras soal Kewarganegaraan, soal Bullying, hingga matras ke-10 Refleksi.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-50">Earphone &amp; Barcode di Persimpangan:</strong> Siapkan earphone audio-visual di cabang kanan (Peran Korban) serta kartu scan barcode kasus di cabang kiri (Peran Saksi).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-50">Papan POIN &amp; SOAL Guru:</strong> Guru memandu jalannya langkah siswa menggunakan papan soal/poin sambil menampilkan aplikasi website di proyektor atau tablet.
                  </span>
                </li>
              </ul>
            </div>

            <div className="p-3.5 rounded-xl bg-[#1B2F4E] border border-amber-300/25 text-xs text-slate-200 leading-relaxed">
              <span className="font-semibold text-amber-300">Tips Integrasi:</span> Buka aplikasi di laptop proyektor kelas pada tab <span className="font-semibold">Mainkan</span>, <span className="font-semibold">Simulasi Audio</span>, dan <span className="font-semibold">Kasus &amp; Barcode</span> sesuai posisi matras yang sedang diinjak siswa.
            </div>
          </div>
        </div>
      </div>

      {/* Cara Bermain & Urutan 10 Matras */}
      <div className="rounded-3xl bg-[#1B2F4E]/90 border border-sky-300/15 p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-300/30 flex items-center justify-center text-amber-300 shrink-0">
              <Footprints className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-slate-50">
                Cara Bermain &amp; Urutan 10 Matras Pancasila Edumatrix
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Panduan langkah demi langkah penggunaan media pembelajaran untuk 10 kotak matras fisik di kelas.
              </p>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#101F36] border border-amber-300/30 text-xs font-semibold text-amber-300 self-start sm:self-auto">
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Total 10 Matras Aktif</span>
          </div>
        </div>

        {/* Grid 1 - 3 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#101F36] border border-sky-300/15 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-lg bg-sky-400/15 border border-sky-300/30 text-sky-300 text-xs font-bold">
                Matras 1 · START
              </span>
              <Footprints className="w-4 h-4 text-sky-300" />
            </div>
            <h3 className="font-display font-bold text-sm sm:text-base text-slate-100">
              Start &amp; Soal Pembuka
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Siswa berdiri di kotak <strong className="text-slate-100">START</strong> sebagai titik awal permainan, lalu menjawab soal pembuka dari guru atau papan digital sebelum melangkah maju.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#101F36] border border-sky-300/15 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-lg bg-rose-400/15 border border-rose-300/30 text-rose-300 text-xs font-bold">
                Matras 2 · KASUS
              </span>
              <ShieldAlert className="w-4 h-4 text-rose-300" />
            </div>
            <h3 className="font-display font-bold text-sm sm:text-base text-slate-100">
              Kasus Perundungan
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Siswa melangkah ke matras kedua untuk mengamati <strong className="text-slate-100">kasus perundungan</strong> nyata (tayangan video kasus atau kartu kasus) dan mengidentifikasi bentuk perundungannya.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#101F36] border border-sky-300/15 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-lg bg-amber-400/15 border border-amber-300/30 text-amber-300 text-xs font-bold">
                Matras 3 · PANCASILA
              </span>
              <BookOpen className="w-4 h-4 text-amber-300" />
            </div>
            <h3 className="font-display font-bold text-sm sm:text-base text-slate-100">
              Soal Nilai Pancasila
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Siswa menjawab <strong className="text-slate-100">soal Pancasila</strong> (khususnya makna Sila ke-2 &ldquo;Kemanusiaan yang Adil dan Beradab&rdquo; serta sejarah perumusannya) untuk memahami dasar sikap menghargai sesama.
            </p>
          </div>
        </div>

        {/* Grid 4 - 5: Persimpangan */}
        <div className="rounded-2xl bg-[#101F36] border border-amber-300/30 p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-300/30 flex items-center justify-center text-amber-300 shrink-0">
                <GitBranch className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base sm:text-lg text-slate-50">
                  Matras 4 &amp; 5 · Persimpangan Peran (Total 5 Matras hingga Persimpangan)
                </h3>
                <p className="text-xs text-slate-300">
                  Pada titik ke-4 terdapat dua matras persimpangan (kanan dan kiri) sehingga terhitung 5 matras hingga persimpangan selesai. Siswa memilih jalur kanan atau kiri.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 sm:p-5 rounded-xl bg-[#1B2F4E]/80 border border-sky-300/20 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-300">
                  <Headphones className="w-4 h-4" />
                  Jalur Kanan · Peran Korban (Earphone)
                </span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-sky-400/15 text-sky-200 border border-sky-300/25">
                  Audio-Visual
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Jika memilih matras persimpangan sebelah <strong className="text-slate-50">kanan</strong>, siswa berperan sebagai <strong className="text-slate-50">Korban</strong>. Guru memakaikan <strong className="text-amber-300">earphone</strong> berisi tayangan audio-visual (suara anak diolok-olok dan dijauhi) agar siswa merasakan langsung bagaimana perasaan menjadi korban perundungan.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-[#1B2F4E]/80 border border-emerald-400/25 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                  <QrCode className="w-4 h-4" />
                  Jalur Kiri · Peran Saksi (Scan Barcode)
                </span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-400/15 text-emerald-200 border border-emerald-400/25">
                  QR + Soal
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Jika memilih matras persimpangan sebelah <strong className="text-slate-50">kiri</strong>, siswa berperan sebagai <strong className="text-slate-50">Saksi</strong>. Siswa melakukan <strong className="text-emerald-300">scan barcode / QR</strong> pada matras untuk melihat skenario kasus nyata dan menjawab soal tindakan membela korban serta melapor kepada guru.
              </p>
            </div>
          </div>
        </div>

        {/* Grid 6 - 10: Lanjutan & Refleksi */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#101F36] border border-sky-300/15 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-lg bg-indigo-400/15 border border-indigo-300/30 text-indigo-300 text-xs font-bold">
                Matras 6–7 · KEWARGANEGARAAN
              </span>
              <Scale className="w-4 h-4 text-indigo-300" />
            </div>
            <h3 className="font-display font-bold text-sm sm:text-base text-slate-100">
              Soal Kewarganegaraan
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Setelah melewati persimpangan peran, siswa melanjutkan langkah ke matras soal <strong className="text-slate-100">Kewarganegaraan (PPKn)</strong> tentang hak dan kewajiban teman, aturan kebersamaan di kelas, dan keadilan sosial.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#101F36] border border-sky-300/15 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-lg bg-rose-400/15 border border-rose-300/30 text-rose-300 text-xs font-bold">
                Matras 8–9 · ANTI-BULLYING
              </span>
              <ShieldCheck className="w-4 h-4 text-rose-300" />
            </div>
            <h3 className="font-display font-bold text-sm sm:text-base text-slate-100">
              Soal Pencegahan Bullying
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Siswa menyelesaikan soal studi kasus <strong className="text-slate-100">bullying</strong> (candaan berlebihan, pengucilan, barang disembunyikan) serta melatih keberanian berkata sopan dan melapor kepada guru.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#101F36] border border-emerald-400/30 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-lg bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
                Matras 10 · REFLEKSI
              </span>
              <Sparkles className="w-4 h-4 text-emerald-300" />
            </div>
            <h3 className="font-display font-bold text-sm sm:text-base text-slate-100">
              Refleksi Akhir Siswa
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Di matras ke-10 (<strong className="text-slate-100">FINISH</strong>), siswa melakukan <strong className="text-emerald-300">refleksi</strong>: mengungkapkan perasaan setelah bermain peran, menulis janji kebaikan, dan mengisi angket empati di Dashboard Siswa.
            </p>
          </div>
        </div>
      </div>

      {/* Tips Merespons Curhatan Anak */}
      <div className="rounded-3xl bg-[#1B2F4E]/90 border border-sky-300/15 p-6 sm:p-8 shadow-xl space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-400/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-slate-50">
              Tips Merespons Curhatan Anak — Menciptakan Ruang Aman
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Panduan sikap guru ketika siswa menuliskan pesan rahasia di Dashboard Siswa atau bercerita langsung.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#101F36] border border-sky-300/15 space-y-2">
            <Ear className="w-5 h-5 text-sky-300" />
            <h3 className="font-display font-bold text-sm sm:text-base text-slate-100">
              1. Dengarkan Tanpa Menyalahkan
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Hindari kalimat seperti “Kenapa tidak melawan?” atau “Cuma bercanda kok baper”. Validasi perasaan anak dengan kalimat: “Terima kasih sudah berani cerita ke Ibu/Bapak.”
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#101F36] border border-sky-300/15 space-y-2">
            <ShieldCheck className="w-5 h-5 text-emerald-300" />
            <h3 className="font-display font-bold text-sm sm:text-base text-slate-100">
              2. Jaga Kerahasiaan &amp; Rasa Aman
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Jangan langsung menegur pelaku di depan seluruh kelas sambil menyebut nama pelapor. Lakukan pendekatan empat mata secara tenang agar korban tetap terlindungi.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#101F36] border border-sky-300/15 space-y-2">
            <BookOpen className="w-5 h-5 text-amber-300" />
            <h3 className="font-display font-bold text-sm sm:text-base text-slate-100">
              3. Ajak Refleksi Sila ke-2 Bersama
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Bangun kesepakatan kelas ramah anak bersama seluruh murid, menekankan bahwa teman sejati saling menjaga dan melapor ke guru adalah sikap mulia.
            </p>
          </div>
        </div>
      </div>

      {/* Tabel Rencana Pengukuran Manfaat (Uji Coba 2-4 Minggu) */}
      <div className="rounded-3xl bg-[#1B2F4E]/90 border border-sky-300/15 p-6 sm:p-8 shadow-xl space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-300/30 flex items-center justify-center text-amber-300">
            <CalendarCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-slate-50">
              Rencana Pengukuran Manfaat (Uji Coba 2–4 Minggu)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Alur evaluasi terstruktur untuk mengukur peningkatan pemahaman Pancasila dan penurunan perilaku perundungan di sekolah.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-sky-300/20 text-slate-300">
                <th className="py-3 pr-4 font-semibold">Tahap</th>
                <th className="py-3 px-3 font-semibold">Waktu</th>
                <th className="py-3 px-3 font-semibold">Aktivitas di Kelas</th>
                <th className="py-3 pl-3 font-semibold">Indikator Keberhasilan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sky-300/10 text-slate-200">
              <tr>
                <td className="py-3.5 pr-4 font-bold text-amber-300 whitespace-nowrap">
                  1. Uji Coba di Satu Kelas
                </td>
                <td className="py-3.5 px-3 whitespace-nowrap">Minggu 1–4</td>
                <td className="py-3.5 px-3">
                  Melaksanakan sesi bermain Matras 10 Grid, Simulasi Audio Empathy Walk, dan scan QR video kasus 1–2 kali per pekan.
                </td>
                <td className="py-3.5 pl-3">
                  Seluruh siswa berpartisipasi aktif dan mencoba peran Korban &amp; Saksi secara bergantian.
                </td>
              </tr>
              <tr>
                <td className="py-3.5 pr-4 font-bold text-amber-300 whitespace-nowrap">
                  2. Tes Pengetahuan Pancasila
                </td>
                <td className="py-3.5 px-3 whitespace-nowrap">Awal &amp; Akhir</td>
                <td className="py-3.5 px-3">
                  Siswa mengerjakan Pre-Test di Minggu 1 dan Post-Test di Minggu 4 melalui tab Dashboard Siswa.
                </td>
                <td className="py-3.5 pl-3">
                  Peningkatan rata-rata skor PPKn (Sila ke-2 &amp; Sejarah BPUPKI/PPKI) di Dashboard Guru.
                </td>
              </tr>
              <tr>
                <td className="py-3.5 pr-4 font-bold text-amber-300 whitespace-nowrap">
                  3. Angket Empati &amp; Keberanian Melapor
                </td>
                <td className="py-3.5 px-3 whitespace-nowrap">Setiap Selesai Sesi</td>
                <td className="py-3.5 px-3">
                  Siswa mengisi 3 pertanyaan refleksi emotikon (Grid 10) dan pesan rahasia untuk guru.
                </td>
                <td className="py-3.5 pl-3">
                  Persentase siswa yang memilih “Berani Melapor” meningkat dan siswa “Masih Takut” tertangani.
                </td>
              </tr>
              <tr>
                <td className="py-3.5 pr-4 font-bold text-amber-300 whitespace-nowrap">
                  4. Bandingkan Perilaku Sebelum &amp; Sesudah
                </td>
                <td className="py-3.5 px-3 whitespace-nowrap">Akhir Minggu 4</td>
                <td className="py-3.5 px-3">
                  Guru mengamati interaksi jam istirahat serta mengunduh rekap CSV &amp; laporan kelas untuk evaluasi sekolah.
                </td>
                <td className="py-3.5 pl-3">
                  Berkurangnya ejekan/pengucilan, meningkatnya sikap saling menolong antarsiswa.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
