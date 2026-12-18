import React, { useEffect, useState } from 'react';
import { KeyRound, LockOpen, Menu, X } from 'lucide-react';
import { UnesaLogo, useSyncedBrandAssets } from './components/BrandAssets';
import { AccessCodeModal, LightboxModal, OrderModal } from './components/Modals';
import { AudioSimPage } from './pages/AudioSimPage';
import { CasesBarcodePage } from './pages/CasesBarcodePage';
import { HomePage } from './pages/HomePage';
import { PlayGridPage } from './pages/PlayGridPage';
import { StudentDashboardPage } from './pages/StudentDashboardPage';
import { TeacherDashboardPage } from './pages/TeacherDashboardPage';
import { TeacherGuidePage } from './pages/TeacherGuidePage';
import { StudentAttempt, TabId } from './types';
import { stopAllSpeech } from './utils/speech';
import {
  loadAttempts,
  loadCompletedGrids,
  loadUnlocked,
  resetSimulatedAttempts,
  saveCompletedGrids,
  saveUnlocked,
  SYNC_EVENT_NAME,
} from './utils/storage';

const NAV_ITEMS: Array<{ id: TabId; label: string }> = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'mainkan', label: 'Mainkan' },
  { id: 'simulasi-audio', label: 'Simulasi Audio' },
  { id: 'kasus-barcode', label: 'Kasus & Barcode' },
  { id: 'dashboard-siswa', label: 'Dashboard Siswa' },
  { id: 'dashboard-guru', label: 'Dashboard Guru' },
  { id: 'panduan-guru', label: 'Panduan Guru' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('beranda');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => loadUnlocked());
  const [completedGrids, setCompletedGrids] = useState<number[]>(() => loadCompletedGrids());
  const [attempts, setAttempts] = useState<StudentAttempt[]>(() => loadAttempts());

  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const { customLogo, setCustomLogo, customIllustration, setCustomIllustration } =
    useSyncedBrandAssets();

  useEffect(() => {
    const syncState = () => {
      setAttempts(loadAttempts());
      setIsUnlocked(loadUnlocked());
      setCompletedGrids(loadCompletedGrids());
    };
    window.addEventListener(SYNC_EVENT_NAME, syncState);
    window.addEventListener('storage', syncState);
    return () => {
      window.removeEventListener(SYNC_EVENT_NAME, syncState);
      window.removeEventListener('storage', syncState);
    };
  }, []);

  const handleNavigate = (tab: TabId) => {
    stopAllSpeech();
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUnlock = () => {
    saveUnlocked(true);
    setIsUnlocked(true);
  };

  const handleLock = () => {
    saveUnlocked(false);
    setIsUnlocked(false);
  };

  const handleCompleteGrid = (tileNumber: number) => {
    setCompletedGrids((prev) => {
      if (prev.includes(tileNumber)) return prev;
      const next = [...prev, tileNumber].sort((a, b) => a - b);
      saveCompletedGrids(next);
      return next;
    });
  };

  const handleResetGridProgress = () => {
    saveCompletedGrids([]);
    setCompletedGrids([]);
  };

  const handleResetSimulatedData = () => {
    const reset = resetSimulatedAttempts();
    setAttempts(reset);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* STICKY HEADER */}
      <header className="no-print sticky top-0 z-40 bg-[#101F36]/90 backdrop-blur-md border-b border-amber-400/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Left: Logo UNESA + Title */}
          <div className="flex items-center gap-3 shrink-0">
            <UnesaLogo
              size="sm"
              showUpload
              customLogo={customLogo}
              onLogoChange={setCustomLogo}
            />
            <button
              type="button"
              onClick={() => handleNavigate('beranda')}
              className="text-left cursor-pointer focus:outline-none"
            >
              <span className="font-display font-bold text-sm sm:text-base text-slate-50 block leading-tight whitespace-nowrap">
                Pancasila Edumatrix
              </span>
              <span className="text-[11px] text-amber-300/90 block leading-tight whitespace-nowrap">
                Grid Empathy Walk
              </span>
            </button>
          </div>

          {/* Center: Desktop Nav Links */}
          <nav
            className="hidden xl:flex items-center gap-5 text-sm font-medium text-slate-300"
            aria-label="Navigasi Utama"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-amber-400 text-amber-300 font-semibold'
                      : 'border-transparent hover:text-white hover:border-sky-300/40'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Access Code Button + Mobile Hamburger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setCodeModalOpen(true)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isUnlocked
                  ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 hover:bg-emerald-500/30'
                  : 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-sm'
              }`}
            >
              {isUnlocked ? (
                <>
                  <LockOpen className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Akses Terbuka</span>
                  <span className="sm:hidden">Terbuka</span>
                </>
              ) : (
                <>
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Masukkan Kode</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="xl:hidden p-2 rounded-xl bg-[#1B2F4E] border border-sky-300/20 text-slate-100 hover:bg-[#233B61] cursor-pointer"
              aria-label="Buka menu navigasi"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-sky-300/15 bg-[#101F36] px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-amber-400/15 text-amber-300 font-semibold border border-amber-300/30'
                      : 'text-slate-200 hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        {activeTab === 'beranda' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenOrderModal={() => setOrderModalOpen(true)}
            onOpenLightbox={(url) => setLightboxImage(url)}
            customIllustration={customIllustration}
            onIllustrationChange={setCustomIllustration}
          />
        )}

        {activeTab === 'mainkan' && (
          <PlayGridPage
            isUnlocked={isUnlocked}
            completedGrids={completedGrids}
            onCompleteGrid={handleCompleteGrid}
            onResetProgress={handleResetGridProgress}
            onOpenCodeModal={() => setCodeModalOpen(true)}
            onNavigate={handleNavigate}
            onOpenLightbox={(url) => setLightboxImage(url)}
            customIllustration={customIllustration}
          />
        )}

        {activeTab === 'simulasi-audio' && (
          <AudioSimPage
            isUnlocked={isUnlocked}
            onOpenCodeModal={() => setCodeModalOpen(true)}
          />
        )}

        {activeTab === 'kasus-barcode' && <CasesBarcodePage customLogo={customLogo} />}

        {activeTab === 'dashboard-siswa' && <StudentDashboardPage customLogo={customLogo} />}

        {activeTab === 'dashboard-guru' && (
          <TeacherDashboardPage
            attempts={attempts}
            onResetSimulatedData={handleResetSimulatedData}
            customLogo={customLogo}
          />
        )}

        {activeTab === 'panduan-guru' && (
          <TeacherGuidePage
            onOpenLightbox={(url) => setLightboxImage(url)}
            customIllustration={customIllustration}
            onIllustrationChange={setCustomIllustration}
          />
        )}
      </main>

      {/* OFFICIAL FOOTER (ALL PAGES) */}
      <footer className="no-print bg-[#0B1628] border-t border-amber-400/25 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <UnesaLogo size="md" customLogo={customLogo} />
              <div>
                <h2 className="font-display font-bold text-base sm:text-lg text-slate-50">
                  Pancasila Edumatrix — Grid Empathy Walk
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  Dikembangkan oleh Tim Mahasiswa Universitas Negeri Surabaya (UNESA)
                </p>
              </div>
            </div>

            <div className="text-xs sm:text-sm text-slate-300 md:text-right space-y-1">
              <p className="font-semibold text-amber-300">Tim Pengembang:</p>
              <p className="text-slate-100 font-medium">
                Diva Merliana
              </p>
              <p className="text-xs text-slate-400">
                Media Pembelajaran PPKn SD · Sila ke-2 Pancasila
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* MODALS */}
      <LightboxModal imageUrl={lightboxImage} onClose={() => setLightboxImage(null)} />
      <AccessCodeModal
        isOpen={codeModalOpen}
        isUnlocked={isUnlocked}
        onClose={() => setCodeModalOpen(false)}
        onUnlock={handleUnlock}
        onLock={handleLock}
      />
      <OrderModal isOpen={orderModalOpen} onClose={() => setOrderModalOpen(false)} />
    </div>
  );
}
