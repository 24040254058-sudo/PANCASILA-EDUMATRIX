import React, { useRef, useState } from 'react';
import { Expand, ImagePlus, RotateCcw, Upload } from 'lucide-react';
import {
  loadCustomIllustration,
  loadCustomLogo,
  saveCustomIllustration,
  saveCustomLogo,
} from '../utils/storage';

const DEFAULT_LOGO_URL = '/assets/aistudio/State_University_of_Surabaya_logo_646d620c.png';
const DEFAULT_ILLUSTRATION_URL = '/assets/aistudio/image_1b6aaf06.png';

interface UnesaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showUpload?: boolean;
  customLogo: string | null;
  onLogoChange?: (dataUrl: string | null) => void;
}

export const UnesaLogo: React.FC<UnesaLogoProps> = ({
  size = 'md',
  showUpload = false,
  customLogo,
  onLogoChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sizeClasses = {
    sm: 'h-9 px-2 py-1',
    md: 'h-11 px-2.5 py-1',
    lg: 'h-16 px-3.5 py-1.5',
  }[size];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        saveCustomLogo(reader.result);
        onLogoChange?.(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const activeLogoSrc = customLogo || DEFAULT_LOGO_URL;

  return (
    <div className="relative inline-flex items-center group shrink-0">
      <div
        className={`inline-flex items-center justify-center bg-white/95 rounded-xl shadow-sm border border-amber-300/40 ${sizeClasses}`}
      >
        <img
          src={activeLogoSrc}
          alt="Logo Universitas Negeri Surabaya (UNESA)"
          referrerPolicy="no-referrer"
          className="h-full w-auto max-w-[130px] object-contain"
        />
      </div>

      {showUpload && (
        <>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Unggah / ganti gambar Logo UNESA"
            className="no-print -ml-2 -mt-6 w-6 h-6 rounded-full bg-[#1B2F4E] border border-amber-300/40 text-amber-200 flex items-center justify-center hover:bg-amber-400 hover:text-slate-900 transition-colors shadow"
          >
            <Upload className="w-3 h-3" />
          </button>
          {customLogo && (
            <button
              type="button"
              onClick={() => {
                saveCustomLogo(null);
                onLogoChange?.(null);
              }}
              title="Kembalikan logo bawaan"
              className="no-print ml-1 -mt-6 w-6 h-6 rounded-full bg-[#1B2F4E] border border-sky-300/30 text-slate-200 flex items-center justify-center hover:bg-slate-700 transition-colors shadow"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          )}
        </>
      )}
    </div>
  );
};

interface GameIllustrationProps {
  srcOverride?: string | null;
  onImageChange?: (dataUrl: string | null) => void;
  onOpenLightbox: (imgUrl: string) => void;
  compact?: boolean;
  caption?: string;
}

export const GameIllustration: React.FC<GameIllustrationProps> = ({
  srcOverride,
  onImageChange,
  onOpenLightbox,
  compact = false,
  caption,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imgError, setImgError] = useState(false);

  const activeSrc = srcOverride || loadCustomIllustration() || DEFAULT_ILLUSTRATION_URL;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImgError(false);
        saveCustomIllustration(reader.result);
        onImageChange?.(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="relative group rounded-2xl border-2 border-amber-300/30 bg-[#1B2F4E]/90 shadow-xl overflow-hidden">
      <button
        type="button"
        onClick={() => onOpenLightbox(activeSrc)}
        className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        aria-label="Perbesar ilustrasi permainan Pancasila Edumatrix"
      >
        {!imgError ? (
          <img
            src={activeSrc}
            alt="Ilustrasi siswa SD bermain di atas matras puzzle Pancasila Edumatrix bersama guru berbaju batik"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
              compact ? 'h-36 sm:h-40' : 'h-64 sm:h-80 lg:h-[360px]'
            }`}
          />
        ) : (
          <div
            className={`w-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#1B2F4E] to-[#101F36] ${
              compact ? 'h-36' : 'h-64 sm:h-80'
            }`}
          >
            <ImagePlus className="w-10 h-10 text-amber-300 mb-2" />
            <p className="text-sm font-semibold text-slate-100">
              Ilustrasi Kelas Pancasila Edumatrix
            </p>
            <p className="text-xs text-slate-300 mt-1">
              Klik tombol unggah di pojok kanan atas untuk menautkan gambar kelas Anda.
            </p>
          </div>
        )}
      </button>

      {/* Corner controls: Zoom + Upload/Replace */}
      <div className="no-print absolute top-2.5 right-2.5 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onOpenLightbox(activeSrc)}
          title="Perbesar ilustrasi"
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0F1D32]/85 hover:bg-[#0F1D32] text-slate-100 text-xs font-medium border border-sky-300/20 backdrop-blur-sm transition-colors cursor-pointer"
        >
          <Expand className="w-3.5 h-3.5 text-amber-300" />
          <span className="hidden sm:inline">Perbesar</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          title="Unggah / ganti ilustrasi game"
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0F1D32]/85 hover:bg-amber-500 hover:text-slate-950 text-amber-200 text-xs font-medium border border-amber-300/30 backdrop-blur-sm transition-colors cursor-pointer"
        >
          <ImagePlus className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Ganti Gambar</span>
        </button>
        {srcOverride && (
          <button
            type="button"
            onClick={() => {
              saveCustomIllustration(null);
              onImageChange?.(null);
            }}
            title="Kembalikan ilustrasi bawaan"
            className="p-1.5 rounded-lg bg-[#0F1D32]/85 hover:bg-slate-700 text-slate-200 border border-sky-300/20 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {caption && (
        <div className="px-4 py-3 bg-[#101F36]/95 border-t border-sky-300/15 text-xs sm:text-sm text-slate-200 leading-relaxed">
          {caption}
        </div>
      )}
    </div>
  );
};

export function useSyncedBrandAssets() {
  const [customLogo, setCustomLogo] = useState<string | null>(() => loadCustomLogo());
  const [customIllustration, setCustomIllustration] = useState<string | null>(() =>
    loadCustomIllustration(),
  );

  return {
    customLogo,
    setCustomLogo,
    customIllustration,
    setCustomIllustration,
  };
}
