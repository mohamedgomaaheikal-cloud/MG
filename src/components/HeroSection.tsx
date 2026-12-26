import React, { useRef, useState } from 'react';
import { ArrowDownRight, ArrowDownLeft, MapPin, Pause, Play } from 'lucide-react';
import { ASSETS, COMPANY, Language, UI } from '../data/shieldData';

interface HeroSectionProps {
  lang: Language;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const isRtl = lang === 'ar';

  const toggleVideo = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[96vh] flex-col justify-between overflow-hidden bg-[#070A12] pt-28 pb-12 sm:pt-32 sm:pb-16"
    >
      {/* Background Video Layer */}
      <video
        ref={videoRef}
        src={ASSETS.heroVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover scale-[1.02]"
      />

      {/* Measured contrast scrims so text stays razor-sharp in both modes */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#070A12]/80 via-[#0A0F1D]/62 to-[#070A12]/90"
        aria-hidden="true"
      />
      <div
        className={`absolute inset-0 ${
          isRtl
            ? 'bg-gradient-to-l from-[#070A12]/85 via-[#070A12]/45 to-transparent'
            : 'bg-gradient-to-r from-[#070A12]/85 via-[#070A12]/45 to-transparent'
        }`}
        aria-hidden="true"
      />

      {/* Subtle architectural ambient orbs */}
      <div
        className="pointer-events-none absolute -top-24 start-1/4 h-80 w-80 rounded-full bg-[#4550D6]/25 blur-[120px] anim-drift"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-12 end-12 h-72 w-72 rounded-full bg-[#F2A84B]/18 blur-[120px] anim-drift"
        aria-hidden="true"
      />

      {/* Main Hero Lockup */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Quiet unboxed eyebrow */}
          <p className="mb-5 flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-slate-300 uppercase">
            <span className="h-px w-8 bg-[#F2A84B]" aria-hidden="true" />
            <span>{UI.hero.eyebrow[lang]}</span>
          </p>

          {/* Editorial Glass Showcase Frame */}
          <div className="rounded-3xl border border-white/14 bg-white/[0.06] p-6 shadow-[0_32px_90px_-28px_rgba(0,0,0,0.75),0_1px_0_rgba(255,255,255,0.2)_inset] backdrop-blur-2xl sm:p-10">
            <h1
              className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.25rem]"
              style={{ textWrap: 'balance' }}
            >
              {lang === 'en' ? 'Shield Engineering' : 'شيلد الهندسية'}
            </h1>

            <p className="mt-4 font-display text-lg font-semibold tracking-[-0.01em] text-[#F2A84B] sm:text-2xl">
              {COMPANY.slogan[lang]}
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-200/90 sm:text-base sm:leading-7">
              {UI.hero.lead[lang]}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#operations"
                className="group glass-sheen inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D98824] to-[#F2A84B] px-6 py-3 text-sm font-bold text-slate-950 shadow-[0_14px_34px_-10px_rgba(242,168,75,0.55)] transition hover:brightness-105 whitespace-nowrap"
              >
                <span>{UI.hero.primaryCta[lang]}</span>
                {isRtl ? (
                  <ArrowDownLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 group-hover:translate-y-0.5" />
                ) : (
                  <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                )}
              </a>

              <a
                href="#location"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/8 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/40 hover:bg-white/14 whitespace-nowrap"
              >
                <MapPin className="h-4 w-4 text-[#F2A84B]" />
                <span>{UI.hero.secondaryCta[lang]}</span>
              </a>

              <button
                type="button"
                onClick={toggleVideo}
                aria-label={isPlaying ? UI.hero.pauseVideo[lang] : UI.hero.playVideo[lang]}
                className="ms-auto inline-flex items-center gap-1.5 rounded-xl border border-white/16 bg-black/35 px-3.5 py-2.5 text-xs font-medium text-slate-200 backdrop-blur-md transition hover:border-white/35 hover:text-white whitespace-nowrap cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{UI.hero.pauseVideo[lang]}</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{UI.hero.playVideo[lang]}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4-Column Architectural Glass Metrics Strip */}
      <div className="relative z-10 mx-auto mt-10 w-full max-w-7xl px-4 sm:mt-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-white/14 bg-white/[0.06] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65),0_1px_0_rgba(255,255,255,0.18)_inset] backdrop-blur-2xl sm:grid-cols-4">
          {UI.hero.metrics.map((metric, idx) => (
            <div
              key={metric.label.en}
              className={`px-5 py-5 sm:px-7 sm:py-6 ${
                idx < 3
                  ? isRtl
                    ? 'sm:border-l sm:border-white/10'
                    : 'sm:border-r sm:border-white/10'
                  : ''
              } ${idx < 2 ? 'border-b border-white/10 sm:border-b-0' : ''} ${
                idx % 2 === 0
                  ? isRtl
                    ? 'border-l border-white/10 sm:border-l'
                    : 'border-r border-white/10 sm:border-r'
                  : ''
              }`}
            >
              <div className="font-display text-2xl font-bold tracking-tight text-white tabular-nums sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs font-medium text-slate-300/90 sm:text-sm">
                {metric.label[lang]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
