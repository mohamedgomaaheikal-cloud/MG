import React from 'react';
import {
  MapPin,
  ExternalLink,
  RotateCcw,
  Sun,
  Moon,
  Globe,
  Target,
  Compass,
  Building2,
} from 'lucide-react';
import {
  ASSETS,
  CAPABILITIES,
  COMPANY,
  KEY_CLIENTS,
  Language,
  SPECIALTIES,
  UI,
} from '../data/shieldData';
import { PWAInstallButton } from './PWAInstallButton';

interface CompanySectionsProps {
  lang: Language;
  theme: 'dark' | 'light';
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onReplayIntro: () => void;
}

export const CompanySections: React.FC<CompanySectionsProps> = ({
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
  onReplayIntro,
}) => {
  const profileRows = [
    {
      label: UI.about.rows.legalName[lang],
      value: COMPANY.legalName[lang],
    },
    {
      label: UI.about.rows.industry[lang],
      value: COMPANY.industry[lang],
    },
    {
      label: UI.about.rows.founded[lang],
      value: COMPANY.founded,
    },
    {
      label: UI.about.rows.size[lang],
      value: COMPANY.size[lang],
    },
    {
      label: UI.about.rows.type[lang],
      value: COMPANY.type[lang],
    },
    {
      label: UI.about.rows.hq[lang],
      value: COMPANY.hq[lang],
    },
  ];

  return (
    <>
      {/* KEY CLIENTS SECTION */}
      <section id="clients" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl reveal">
            <h2
              className="font-display text-3xl font-bold tracking-[-0.025em] text-slate-900 dark:text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {UI.clients.title[lang]}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              {UI.clients.subtitle[lang]}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 reveal">
            {KEY_CLIENTS.map((client, idx) => (
              <div
                key={client.name}
                className="glass-panel glass-sheen flex flex-col justify-between rounded-2xl p-6 transition duration-300 hover:-translate-y-0.5 hover:border-[#D98824]/40 dark:hover:border-[#F2A84B]/40"
              >
                <div className="flex items-center justify-between text-xs font-semibold text-slate-400 tabular-nums">
                  <Building2 className="h-4 w-4 text-[#D98824] dark:text-[#F2A84B]" />
                  <span>0{idx + 1}</span>
                </div>
                <div className="mt-6">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {lang === 'en' ? client.name : client.ar}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {client.sector[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES SECTION */}
      <section id="capabilities" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl reveal">
            <h2
              className="font-display text-3xl font-bold tracking-[-0.025em] text-slate-900 dark:text-white sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              {UI.capabilities.title[lang]}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              {UI.capabilities.subtitle[lang]}
            </p>
          </div>

          {/* Asymmetric Architectural Glass Bento Grid */}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 reveal">
            {CAPABILITIES.map((cap, idx) => (
              <div
                key={cap.num}
                className={`glass-panel glass-sheen flex flex-col rounded-2xl p-6 sm:p-7 transition duration-300 hover:-translate-y-0.5 hover:border-[#D98824]/45 dark:hover:border-[#F2A84B]/45 ${
                  idx === 0 ? 'lg:col-span-2' : ''
                } ${idx === 5 ? 'lg:col-span-2' : ''}`}
              >
                <span className="font-display text-2xl font-bold text-[#D98824] dark:text-[#F2A84B] tabular-nums">
                  {cap.num}
                </span>
                <h3
                  className="mt-4 font-display text-lg font-bold leading-snug text-slate-900 dark:text-white sm:text-xl"
                  style={{ textWrap: 'balance' }}
                >
                  {cap.title[lang]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {cap.desc[lang]}
                </p>
              </div>
            ))}
          </div>

          {/* Quiet Unboxed Inline Specialties */}
          <div className="mt-10 border-t border-slate-900/10 pt-6 dark:border-white/10 reveal">
            <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:gap-6">
              <span className="shrink-0 text-xs font-bold uppercase tracking-widest text-[#D98824] dark:text-[#F2A84B]">
                {UI.capabilities.specialtiesLabel[lang]}
              </span>
              <p className="text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-300">
                {SPECIALTIES[lang].join('  ·  ')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT & CORPORATE PROFILE SECTION */}
      <section id="about" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Overview Column */}
            <div className="lg:col-span-7 reveal">
              <h2
                className="font-display text-3xl font-bold tracking-[-0.025em] text-slate-900 dark:text-white sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                {UI.about.title[lang]}
              </h2>

              <p className="mt-5 font-display text-lg font-medium leading-relaxed text-slate-800 dark:text-slate-200 sm:text-xl">
                {COMPANY.aboutLead[lang]}
              </p>

              <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base sm:leading-8">
                {COMPANY.aboutBody[lang]}
              </p>

              <p className="mt-5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {COMPANY.legalNote[lang]}
              </p>

              {/* Vision & Mission Glass Cards */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="glass-panel rounded-2xl p-6">
                  <div className="flex items-center gap-2.5 text-[#D98824] dark:text-[#F2A84B]">
                    <Compass className="h-5 w-5" />
                    <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                      {UI.about.visionTitle[lang]}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {COMPANY.vision[lang]}
                  </p>
                </div>

                <div className="glass-panel rounded-2xl p-6">
                  <div className="flex items-center gap-2.5 text-[#D98824] dark:text-[#F2A84B]">
                    <Target className="h-5 w-5" />
                    <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                      {UI.about.missionTitle[lang]}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {COMPANY.mission[lang]}
                  </p>
                </div>
              </div>
            </div>

            {/* Corporate Profile Hairline Specification Panel */}
            <div className="lg:col-span-5 reveal">
              <div className="glass-panel-strong rounded-3xl p-6 sm:p-8">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {UI.about.profileTitle[lang]}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#D98824] dark:text-[#F2A84B]">
                  {COMPANY.slogan[lang]}
                </p>

                <dl className="mt-6 divide-y divide-slate-900/8 dark:divide-white/8">
                  {profileRows.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col gap-1 py-4 first:pt-2 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <dt className="shrink-0 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {row.label}
                      </dt>
                      <dd className="text-sm font-medium text-slate-900 dark:text-slate-100 sm:text-end tabular-nums">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HEADQUARTERS LOCATION ONLY (STRICTLY NO PHONE / WHATSAPP / EMAIL) */}
      <section id="location" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-panel-strong overflow-hidden rounded-3xl reveal">
            <div className="grid lg:grid-cols-12">
              {/* Address Details */}
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5">
                <h2
                  className="font-display text-3xl font-bold tracking-[-0.025em] text-slate-900 dark:text-white sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  {UI.location.title[lang]}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {UI.location.subtitle[lang]}
                </p>

                <div className="mt-8 space-y-5 border-t border-slate-900/8 pt-6 dark:border-white/8">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D98824] dark:text-[#F2A84B]" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {UI.location.addressLabel[lang]}
                      </div>
                      <div className="mt-1 text-sm font-semibold leading-relaxed text-slate-900 dark:text-white">
                        {COMPANY.hq[lang]}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 h-5 w-5 shrink-0 text-center text-xs font-bold text-[#D98824] dark:text-[#F2A84B]">
                      +
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {UI.location.plusCodeLabel[lang]}
                      </div>
                      <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                        {COMPANY.plusCode}
                      </div>
                    </div>
                  </div>
                </div>

                <a
                  href={ASSETS.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group glass-sheen mt-8 inline-flex w-fit items-center gap-2 rounded-xl bg-gradient-to-r from-[#D98824] to-[#F2A84B] px-6 py-3 text-sm font-bold text-slate-950 shadow-[0_14px_34px_-12px_rgba(242,168,75,0.5)] transition hover:brightness-105 whitespace-nowrap"
                >
                  <span>{UI.location.openMaps[lang]}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              {/* Embedded Google Map */}
              <div className="relative min-h-[340px] border-t border-slate-900/8 lg:col-span-7 lg:min-h-[420px] lg:border-t-0 lg:border-s dark:border-white/8">
                <iframe
                  title={COMPANY.hq[lang]}
                  src={ASSETS.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full min-h-[340px] border-0 map-embed-filter lg:min-h-[420px]"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUIET FOOTER */}
      <footer className="relative border-t border-slate-900/8 py-12 dark:border-white/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            {/* Brand */}
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-900/10 bg-white/70 p-1.5 backdrop-blur-md dark:border-white/12 dark:bg-white/6">
                <img
                  src={ASSETS.logo}
                  alt={COMPANY.name}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <div className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {lang === 'en' ? 'Shield Engineering' : 'شيلد الهندسية'}
                </div>
                <div className="text-xs font-medium text-[#D98824] dark:text-[#F2A84B]">
                  {COMPANY.slogan[lang]}
                </div>
              </div>
            </div>

            {/* Footer Utilities */}
            <div className="flex flex-wrap items-center gap-2.5">
              <PWAInstallButton lang={lang} variant="footer" />

              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-900/10 bg-white/60 px-3.5 py-2 text-xs font-semibold text-slate-700 backdrop-blur-md transition hover:border-[#D98824]/50 hover:text-slate-950 dark:border-white/10 dark:bg-white/6 dark:text-slate-200 dark:hover:border-[#F2A84B]/50 dark:hover:text-white whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#D98824] dark:text-[#F2A84B]" />
                <span>{UI.footer.replayIntro[lang]}</span>
              </button>

              <button
                type="button"
                onClick={onToggleLang}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-900/10 bg-white/60 px-3.5 py-2 text-xs font-semibold text-slate-700 backdrop-blur-md transition hover:border-[#D98824]/50 hover:text-slate-950 dark:border-white/10 dark:bg-white/6 dark:text-slate-200 dark:hover:border-[#F2A84B]/50 dark:hover:text-white whitespace-nowrap cursor-pointer"
              >
                <Globe className="h-3.5 w-3.5 text-[#D98824] dark:text-[#F2A84B]" />
                <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label="Toggle theme"
                className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-900/10 bg-white/60 text-slate-700 backdrop-blur-md transition hover:border-[#D98824]/50 hover:text-slate-950 dark:border-white/10 dark:bg-white/6 dark:text-slate-200 dark:hover:border-[#F2A84B]/50 dark:hover:text-white cursor-pointer"
              >
                {theme === 'dark' ? (
                  <Sun className="h-3.5 w-3.5 text-[#F2A84B]" />
                ) : (
                  <Moon className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-slate-900/6 pt-6 text-xs text-slate-500 dark:border-white/6 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>{UI.footer.rights[lang]}</p>
            <p>{COMPANY.hq[lang]}</p>
          </div>
        </div>
      </footer>
    </>
  );
};
