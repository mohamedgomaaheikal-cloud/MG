import React, { useState } from 'react';
import {
  Download,
  Share,
  PlusSquare,
  MoreVertical,
  Smartphone,
  X,
  WifiOff,
  CheckCircle2,
} from 'lucide-react';
import { ASSETS, COMPANY, Language } from '../data/shieldData';
import { usePWAInstall, useOnlineStatus } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  lang: Language;
  scrolled?: boolean;
  variant?: 'navbar' | 'footer' | 'drawer';
}

const COPY = {
  installShort: { en: 'Install App', ar: 'تثبيت التطبيق' },
  installFooter: { en: 'Install on Mobile', ar: 'تثبيت على الموبايل' },
  modalTitle: {
    en: 'Install Shield Engineering App',
    ar: 'تثبيت تطبيق شيلد الهندسية',
  },
  modalSubtitle: {
    en: 'Add Shield directly to your home screen for instant full-screen access.',
    ar: 'أضف شيلد مباشرة إلى الشاشة الرئيسية لتصفح أسرع كأي تطبيق أصلي.',
  },
  directBtn: { en: 'Install Now', ar: 'تثبيت الآن' },
  iosTab: { en: 'iPhone / Safari', ar: 'آيفون / سفاري' },
  androidTab: { en: 'Android / Chrome', ar: 'أندرويد / كروم' },
  iosSteps: {
    en: [
      'Open this page in Safari on your iPhone or iPad.',
      'Tap the Share icon at the bottom (or top) of Safari.',
      'Scroll down and choose "Add to Home Screen".',
      'Tap "Add" in the top-right corner to launch Shield as an app.',
    ],
    ar: [
      'افتح الصفحة من متصفح سفاري (Safari) على الآيفون أو الآيباد.',
      'اضغط على زر المشاركة (Share) أسفل الشاشة.',
      'اسحب للأسفل واختر "إضافة إلى الصفحة الرئيسية" (Add to Home Screen).',
      'اضغط "إضافة" (Add) بالأعلى ليظهر تطبيق شيلد على شاشتك.',
    ],
  },
  androidSteps: {
    en: [
      'Open this page in Google Chrome on your Android phone.',
      'Tap the three-dot menu (⋮) in the top-right corner.',
      'Select "Install app" or "Add to Home screen".',
      'Confirm to install Shield directly to your app drawer.',
    ],
    ar: [
      'افتح الصفحة من متصفح كروم (Chrome) على هاتف أندرويد.',
      'اضغط على القائمة (⋮) في أعلى المتصفح.',
      'اختر "تثبيت التطبيق" (Install app) أو "الإضافة إلى الشاشة الرئيسية".',
      'أكّد التثبيت ليظهر تطبيق شيلد بين تطبيقاتك.',
    ],
  },
  close: { en: 'Got it', ar: 'حسناً' },
  offline: {
    en: 'Offline Mode — Showing cached content',
    ar: 'وضع عدم الاتصال — عرض المحتوى المحفوظ',
  },
};

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  lang,
  scrolled = true,
  variant = 'navbar',
}) => {
  const { isInstallable, isInstalled, isIOS, isAndroid, install } =
    usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [activeTab, setActiveTab] = useState<'ios' | 'android'>('ios');

  // Hide cleanly when already running in standalone installed mode
  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) return;
    }
    setActiveTab(isIOS ? 'ios' : 'android');
    setShowGuide(true);
  };

  const buttonClass =
    variant === 'navbar'
      ? `hidden sm:inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
          scrolled
            ? 'border-[#D98824]/40 bg-[#D98824]/12 text-[#8E530B] hover:bg-[#D98824]/20 dark:border-[#F2A84B]/40 dark:bg-[#F2A84B]/12 dark:text-[#F2A84B] dark:hover:bg-[#F2A84B]/22'
            : 'border-[#F2A84B]/45 bg-[#F2A84B]/15 text-[#F7CA86] hover:bg-[#F2A84B]/25'
        }`
      : variant === 'drawer'
      ? 'flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D98824] to-[#F2A84B] px-4 py-2.5 text-xs font-bold text-slate-950 shadow-sm transition hover:brightness-105 cursor-pointer'
      : 'inline-flex items-center gap-1.5 rounded-xl border border-[#D98824]/40 bg-[#D98824]/12 px-3.5 py-2 text-xs font-semibold text-[#8E530B] backdrop-blur-md transition hover:bg-[#D98824]/20 dark:border-[#F2A84B]/40 dark:bg-[#F2A84B]/12 dark:text-[#F2A84B] dark:hover:bg-[#F2A84B]/22 whitespace-nowrap cursor-pointer';

  const label =
    variant === 'footer' ? COPY.installFooter[lang] : COPY.installShort[lang];

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label={label}
        className={buttonClass}
      >
        <Download className="h-3.5 w-3.5 shrink-0" />
        <span>{label}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label={COPY.modalTitle[lang]}
          onClick={() => setShowGuide(false)}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-[#0B101D]/95 p-6 text-slate-100 shadow-[0_32px_90px_rgba(0,0,0,0.85),0_1px_0_rgba(255,255,255,0.18)_inset]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              aria-label="Close"
              className="absolute top-4 end-4 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/12 bg-white/6 text-slate-300 transition hover:border-[#F2A84B]/60 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* App Preview Header */}
            <div className="flex items-center gap-3.5 pe-10">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-[#080B12] p-2 shadow-lg">
                <img
                  src={ASSETS.logo}
                  alt={COMPANY.name}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-white sm:text-lg">
                  {COPY.modalTitle[lang]}
                </h3>
                <p className="mt-0.5 text-xs text-slate-400">
                  {COPY.modalSubtitle[lang]}
                </p>
              </div>
            </div>

            {/* Direct native install button if available */}
            {isInstallable && (
              <button
                type="button"
                onClick={async () => {
                  const ok = await install();
                  if (ok) setShowGuide(false);
                }}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D98824] to-[#F2A84B] px-5 py-3 text-sm font-bold text-slate-950 shadow-md transition hover:brightness-105 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>{COPY.directBtn[lang]}</span>
              </button>
            )}

            {/* Platform Switch Tabs */}
            <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-xl border border-white/10 bg-white/5 p-1">
              <button
                type="button"
                onClick={() => setActiveTab('ios')}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
                  activeTab === 'ios'
                    ? 'bg-[#F2A84B] text-slate-950 shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Share className="h-3.5 w-3.5" />
                <span>{COPY.iosTab[lang]}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('android')}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
                  activeTab === 'android'
                    ? 'bg-[#F2A84B] text-slate-950 shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>{COPY.androidTab[lang]}</span>
              </button>
            </div>

            {/* Step-by-Step Instructions */}
            <ol className="mt-5 space-y-3">
              {(activeTab === 'ios'
                ? COPY.iosSteps[lang]
                : COPY.androidSteps[lang]
              ).map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm leading-relaxed text-slate-200"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-[11px] font-bold text-[#F2A84B] tabular-nums">
                    {idx + 1}
                  </span>
                  <span className="flex-1">{step}</span>
                </li>
              ))}
            </ol>

            {/* Quick Visual Icon Hint */}
            <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-4 py-2.5 text-xs text-slate-400">
              {activeTab === 'ios' ? (
                <>
                  <Share className="h-4 w-4 text-[#F2A84B]" />
                  <span>→</span>
                  <PlusSquare className="h-4 w-4 text-[#F2A84B]" />
                  <span>→</span>
                  <CheckCircle2 className="h-4 w-4 text-[#F2A84B]" />
                </>
              ) : (
                <>
                  <MoreVertical className="h-4 w-4 text-[#F2A84B]" />
                  <span>→</span>
                  <Download className="h-4 w-4 text-[#F2A84B]" />
                  <span>→</span>
                  <CheckCircle2 className="h-4 w-4 text-[#F2A84B]" />
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full rounded-xl border border-white/15 bg-white/8 py-2.5 text-xs font-semibold text-white transition hover:bg-white/14 cursor-pointer"
            >
              {COPY.close[lang]}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC<{ lang: Language }> = ({ lang }) => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 start-4 z-[85] inline-flex items-center gap-2 rounded-xl border border-[#F2A84B]/40 bg-[#0B101D]/92 px-3.5 py-2 text-xs font-semibold text-[#F2A84B] shadow-2xl backdrop-blur-xl"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" />
      <span>{COPY.offline[lang]}</span>
    </div>
  );
};
