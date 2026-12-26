import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { ASSETS, COMPANY, Language, UI } from '../data/shieldData';

interface IntroSplashProps {
  lang: Language;
  onComplete: () => void;
}

export const IntroSplash: React.FC<IntroSplashProps> = ({ lang, onComplete }) => {
  const [exiting, setExiting] = useState(false);

  const handleDismiss = () => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, 620);
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const autoTimer = window.setTimeout(
      () => {
        setExiting(true);
        window.setTimeout(onComplete, 620);
      },
      prefersReduced ? 900 : 2850
    );

    return () => window.clearTimeout(autoTimer);
  }, [onComplete]);

  const isRtl = lang === 'ar';

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#070A12] text-slate-100 transition-all duration-[620ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
        exiting ? 'opacity-0 scale-[1.03] pointer-events-none' : 'opacity-100 scale-100'
      }`}
      role="dialog"
      aria-label={COMPANY.name}
    >
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 arch-grid opacity-45 pointer-events-none" />

      {/* Layered ambient radial spotlights matched to Shield logo navy + amber */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(242, 168, 75, 0.16) 0%, rgba(69, 80, 214, 0.18) 32%, rgba(7, 10, 18, 0) 68%)',
        }}
      />
      <div
        className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-[#4550D6]/20 blur-[110px] anim-drift pointer-events-none"
      />
      <div
        className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-[#F2A84B]/16 blur-[120px] anim-drift pointer-events-none"
      />

      {/* Skip button */}
      <button
        type="button"
        onClick={handleDismiss}
        className="absolute top-6 end-6 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium tracking-wide text-slate-200 backdrop-blur-xl transition hover:border-[#F2A84B]/50 hover:bg-white/10 hover:text-white whitespace-nowrap cursor-pointer"
      >
        <span>{UI.intro.skip[lang]}</span>
        {isRtl ? <ArrowLeft className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
      </button>

      {/* Center cinematic glass stage */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        {/* Orbital rings + Logo emblem */}
        <div className="relative mb-8 flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
          {/* Outer slow dashed orbital ring */}
          <svg
            viewBox="0 0 240 240"
            className="absolute inset-0 h-full w-full anim-orbit-cw opacity-45"
            aria-hidden="true"
          >
            <circle
              cx="120"
              cy="120"
              r="114"
              fill="none"
              stroke="url(#shieldGradOuter)"
              strokeWidth="1"
              strokeDasharray="6 10"
            />
            <defs>
              <linearGradient id="shieldGradOuter" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F2A84B" stopOpacity="0.9" />
                <stop offset="55%" stopColor="#4550D6" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#F2A84B" stopOpacity="0.1" />
              </linearGradient>
            </defs>
          </svg>

          {/* Counter-rotating accent arc */}
          <svg
            viewBox="0 0 240 240"
            className="absolute inset-2 h-[calc(100%-16px)] w-[calc(100%-16px)] anim-orbit-ccw opacity-70"
            aria-hidden="true"
          >
            <path
              d="M 120 14 A 106 106 0 0 1 226 120"
              fill="none"
              stroke="#F2A84B"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M 120 226 A 106 106 0 0 1 14 120"
              fill="none"
              stroke="#4550D6"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>

          {/* Traced golden ring */}
          <svg
            viewBox="0 0 240 240"
            className="absolute inset-4 h-[calc(100%-32px)] w-[calc(100%-32px)] -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="120"
              cy="120"
              r="105"
              fill="none"
              stroke="url(#ringTraceGrad)"
              strokeWidth="1.25"
              className="anim-ring-trace"
            />
            <defs>
              <linearGradient id="ringTraceGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F2A84B" />
                <stop offset="50%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#4550D6" />
              </linearGradient>
            </defs>
          </svg>

          {/* Frosted glass medallion housing the transparent Shield logo */}
          <div className="relative flex h-40 w-40 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white/[0.06] shadow-[0_24px_80px_rgba(0,0,0,0.65),0_1px_0_rgba(255,255,255,0.22)_inset] backdrop-blur-2xl sm:h-44 sm:w-44">
            <img
              src={ASSETS.logo}
              alt={COMPANY.name}
              className="h-28 w-28 object-contain select-none anim-shield-in sm:h-32 sm:w-32"
              draggable={false}
            />
            {/* Diagonal light sweep across emblem */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-white/35 to-transparent anim-shimmer"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Company Wordmark */}
        <h1 className="font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-5xl anim-text-rise-1">
          {lang === 'en' ? 'Shield Engineering' : 'شيلد الهندسية'}
        </h1>

        {/* Exact Slogan */}
        <p className="mt-3 text-base font-semibold tracking-wide text-[#F2A84B] sm:text-lg anim-text-rise-2">
          {COMPANY.slogan[lang]}
        </p>

        {/* Quiet subtitle */}
        <p className="mt-2 text-xs tracking-[0.14em] text-slate-400 uppercase sm:text-xs anim-text-rise-2">
          {UI.intro.tagline[lang]}
        </p>

        {/* Minimalist progress rail */}
        <div className="mt-10 h-[2px] w-52 overflow-hidden rounded-full bg-white/10 sm:w-64">
          <div className="h-full w-full bg-gradient-to-r from-[#4550D6] via-[#F2A84B] to-[#F7CA86] anim-progress" />
        </div>
      </div>
    </div>
  );
};
