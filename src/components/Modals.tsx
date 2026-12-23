import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, KeyRound, Lock, LockOpen, MessageCircle, X } from 'lucide-react';
import { ACCESS_CODE } from '../data/educationalData';

const WHATSAPP_NUMBER = '6289516511217';
const WHATSAPP_DISPLAY = '0895-1651-1217';

interface LightboxModalProps {
  imageUrl: string | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ imageUrl, onClose }) => {
  if (!imageUrl) return null;
  return (
    <div
      className="no-print fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Tampilan besar ilustrasi Pancasila Edumatrix"
    >
      <div
        className="relative max-w-5xl w-full bg-[#101F36] border border-amber-300/30 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-sky-300/15">
          <div>
            <h3 className="text-base font-semibold text-slate-100">
              Ilustrasi Kelas Pancasila Edumatrix — Matras 10 Grid
            </h3>
            <p className="text-xs text-slate-300">
              Matras puzzle 10 grid di lantai kelas, siswa bermain aktif, earphone empati, dan papan POIN/SOAL guru.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Tutup tampilan besar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-4 bg-[#0B1628] flex items-center justify-center">
          <img
            src={imageUrl}
            alt="Ilustrasi besar kelas Pancasila Edumatrix 10 Grid"
            referrerPolicy="no-referrer"
            className="max-h-[75vh] w-auto rounded-xl object-contain"
          />
        </div>
      </div>
    </div>
  );
};

interface AccessCodeModalProps {
  isOpen: boolean;
  isUnlocked: boolean;
  onClose: () => void;
  onUnlock: () => void;
  onLock: () => void;
}

export const AccessCodeModal: React.FC<AccessCodeModalProps> = ({
  isOpen,
  isUnlocked,
  onClose,
  onUnlock,
  onLock,
}) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim().toUpperCase() === ACCESS_CODE) {
      setError('');
      onUnlock();
      setCode('');
      onClose();
    } else {
      setError('Kode belum cocok. Gunakan kode demo: EDUMATRIX');
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Masukkan Kode Akses Edumatrix"
    >
      <div
        className="max-w-md w-full bg-[#1B2F4E] border border-sky-300/20 rounded-2xl p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-300">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-100">Kode Akses Paket Sekolah</h3>
              <p className="text-xs text-slate-300">Buka Grid 4–10 dan Skenario Audio 2–4</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isUnlocked ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-400/30 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-emerald-200">
                  Akses Penuh Aktif (Kode: {ACCESS_CODE})
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  Seluruh 10 kotak matras dan 4 skenario audio Empathy Walk telah terbuka untuk kelas Anda.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  onLock();
                  onClose();
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-rose-400/30 text-rose-200 hover:bg-rose-500/15 text-sm font-medium transition-colors cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                Kunci Kembali (Mode Demo Gratis)
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold text-sm transition-colors cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="access-code-input" className="block text-sm font-medium text-slate-200 mb-1.5">
                Kode Akses Website
              </label>
              <input
                id="access-code-input"
                type="text"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setError('');
                }}
                placeholder="Ketik EDUMATRIX"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0F1D32] border border-sky-300/25 text-slate-100 placeholder:text-slate-400 font-mono uppercase tracking-wider focus:outline-none focus:border-amber-400"
              />
              <p className="text-xs text-slate-300 mt-1.5">
                Petunjuk Demo: masukkan kode <span className="font-mono font-semibold text-amber-300">EDUMATRIX</span>
              </p>
              {error && <p className="text-xs text-rose-300 mt-1.5">{error}</p>}
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setCode(ACCESS_CODE)}
                className="px-3.5 py-2 rounded-xl border border-sky-300/20 text-slate-200 hover:bg-white/5 text-xs font-medium cursor-pointer"
              >
                Isi Kode Demo
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold text-sm transition-colors cursor-pointer"
              >
                <LockOpen className="w-4 h-4" />
                Aktifkan Akses
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OrderModal: React.FC<OrderModalProps> = ({ isOpen, onClose }) => {
  const [schoolName, setSchoolName] = useState('');
  const [teacherName, setTeacherName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [qty, setQty] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const total = qty * 235000;
  const orderText = `Halo Admin Pancasila Edumatrix UNESA, saya ${
    teacherName.trim() || '(Nama Guru)'
  } dari ${
    schoolName.trim() || '(Nama Sekolah)'
  } ingin memesan ${qty} paket Matras Fisik 10 Grid + Akses Website (Total: Rp${total.toLocaleString(
    'id-ID',
  )}). Nomor kontak saya: ${whatsapp.trim() || '-'}. Mohon info pemesanan lebih lanjut.`;
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderText)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!schoolName.trim() || !teacherName.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setSchoolName('');
    setTeacherName('');
    setWhatsapp('');
    setQty(1);
    onClose();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={resetAndClose}
      role="dialog"
      aria-modal="true"
      aria-label="Formulir Pemesanan Paket Pancasila Edumatrix via WhatsApp"
    >
      <div
        className="max-w-lg w-full bg-[#1B2F4E] border border-sky-300/20 rounded-2xl p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-400/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-100">Pesan Paket Bundling Sekolah</h3>
              <p className="text-xs text-slate-300">
                WhatsApp Resmi: <span className="font-mono font-semibold text-emerald-300">{WHATSAPP_DISPLAY}</span> · Rp235.000/paket
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-400/30 space-y-2">
              <div className="flex items-center gap-2 text-emerald-300 font-semibold text-sm">
                <CheckCircle2 className="w-5 h-5" />
                Pesan WhatsApp Siap Dikirim ke {WHATSAPP_DISPLAY}
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">{orderText}</p>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={resetAndClose}
                className="px-4 py-2.5 rounded-xl border border-sky-300/20 text-slate-200 text-sm cursor-pointer"
              >
                Tutup
              </button>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Kirim ke WhatsApp Sekarang
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-medium text-slate-200 mb-1">Nama Sekolah / SD *</label>
              <input
                type="text"
                required
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                placeholder="Contoh: SDN Ketintang 1 Surabaya"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0F1D32] border border-sky-300/20 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-200 mb-1">Nama Guru / Pemesan *</label>
                <input
                  type="text"
                  required
                  value={teacherName}
                  onChange={(e) => setTeacherName(e.target.value)}
                  placeholder="Contoh: Ibu Sari, S.Pd"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0F1D32] border border-sky-300/20 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-200 mb-1">Nomor WhatsApp Pemesan</label>
                <input
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="08xxxxxxxxxx"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0F1D32] border border-sky-300/20 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#101F36] border border-sky-300/15">
              <div>
                <p className="text-xs text-slate-300">Jumlah Paket (Rp235.000/paket)</p>
                <p className="text-base font-bold text-amber-300 font-mono tabular-nums mt-0.5">
                  Rp{total.toLocaleString('id-ID')}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded-lg bg-[#1B2F4E] border border-sky-300/20 text-slate-100 font-bold cursor-pointer"
                >
                  -
                </button>
                <span className="w-8 text-center font-mono tabular-nums text-sm font-semibold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  className="w-8 h-8 rounded-lg bg-[#1B2F4E] border border-sky-300/20 text-slate-100 font-bold cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  'Halo Admin Pancasila Edumatrix UNESA, saya ingin bertanya info pemesanan paket matras 10 grid.',
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-emerald-300 hover:text-emerald-200 font-semibold"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Chat Langsung ({WHATSAPP_DISPLAY})
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2 rounded-xl border border-sky-300/20 text-slate-200 hover:bg-white/5 text-sm cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold text-sm cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Siapkan Pesan WA
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
