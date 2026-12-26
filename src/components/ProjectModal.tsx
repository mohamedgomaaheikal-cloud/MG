import React, { useEffect, useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { Language, ProjectItem, PROJECTS, UI } from '../data/shieldData';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Language;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  lang,
  onClose,
  onSelectProject,
}) => {
  const [imgIndex, setImgIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const isRtl = lang === 'ar';

  useEffect(() => {
    setImgIndex(0);
    setZoomed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setImgIndex((curr) => {
          const delta = isRtl ? -1 : 1;
          return (curr + delta + project.images.length) % project.images.length;
        });
      } else if (e.key === 'ArrowLeft') {
        setImgIndex((curr) => {
          const delta = isRtl ? 1 : -1;
          return (curr + delta + project.images.length) % project.images.length;
        });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, isRtl]);

  if (!project) return null;

  const totalImages = project.images.length;
  const activeImage = project.images[imgIndex] ?? project.images[0];
  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = currentIdx > 0 ? PROJECTS[currentIdx - 1] : null;
  const nextProject =
    currentIdx >= 0 && currentIdx < PROJECTS.length - 1
      ? PROJECTS[currentIdx + 1]
      : null;

  const goPrevImg = () =>
    setImgIndex((curr) => (curr - 1 + totalImages) % totalImages);
  const goNextImg = () => setImgIndex((curr) => (curr + 1) % totalImages);

  const formatNum = (n: number) => String(n).padStart(2, '0');

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/82 p-3 backdrop-blur-2xl sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={project.title[lang]}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-white/14 bg-[#0B101D]/92 text-slate-100 shadow-[0_32px_110px_rgba(0,0,0,0.85),0_1px_0_rgba(255,255,255,0.16)_inset]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-400 tabular-nums">
              <span className="font-bold text-[#F2A84B]">
                {UI.modal.milestone[lang]} {formatNum(project.order)}
              </span>
              <span className="mx-1.5 opacity-40">·</span>
              <span>{project.sector[lang]}</span>
              {project.dateLabel && (
                <>
                  <span className="mx-1.5 opacity-40">·</span>
                  <span>{project.dateLabel[lang]}</span>
                </>
              )}
            </p>
            <h3 className="mt-1 truncate font-display text-lg font-bold text-white sm:text-xl">
              {project.title[lang]}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={UI.modal.close[lang]}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/6 text-slate-200 transition hover:border-[#F2A84B]/60 hover:bg-white/12 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="grid flex-1 overflow-y-auto lg:grid-cols-12">
          {/* Gallery Viewer */}
          <div className="flex flex-col bg-black/45 lg:col-span-7 xl:col-span-8">
            <div className="relative flex min-h-[300px] flex-1 items-center justify-center overflow-hidden sm:min-h-[420px]">
              <img
                src={activeImage.src}
                alt={activeImage.caption[lang]}
                referrerPolicy="no-referrer"
                onClick={() => setZoomed((z) => !z)}
                className={`max-h-[54vh] w-full object-contain transition duration-300 cursor-zoom-in ${
                  zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
                }`}
              />

              {/* Counter + Zoom */}
              <div className="absolute top-3 start-3 flex items-center gap-2">
                <span className="rounded-lg border border-white/15 bg-black/60 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md tabular-nums">
                  {imgIndex + 1} / {totalImages}
                </span>
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label="Toggle zoom"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-black/60 text-white backdrop-blur-md transition hover:border-[#F2A84B]/60 cursor-pointer"
                >
                  {zoomed ? (
                    <ZoomOut className="h-3.5 w-3.5" />
                  ) : (
                    <ZoomIn className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Prev / Next Photo Arrows */}
              {totalImages > 1 && (
                <>
                  <button
                    type="button"
                    onClick={isRtl ? goNextImg : goPrevImg}
                    aria-label="Previous image"
                    className="absolute start-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition hover:border-[#F2A84B]/60 hover:bg-black/80 cursor-pointer"
                  >
                    {isRtl ? (
                      <ChevronRight className="h-5 w-5" />
                    ) : (
                      <ChevronLeft className="h-5 w-5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={isRtl ? goPrevImg : goNextImg}
                    aria-label="Next image"
                    className="absolute end-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition hover:border-[#F2A84B]/60 hover:bg-black/80 cursor-pointer"
                  >
                    {isRtl ? (
                      <ChevronLeft className="h-5 w-5" />
                    ) : (
                      <ChevronRight className="h-5 w-5" />
                    )}
                  </button>
                </>
              )}

              {/* Caption Strip */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-5 pt-10 pb-3.5">
                <p className="text-xs leading-relaxed text-slate-100 sm:text-sm">
                  {activeImage.caption[lang]}
                </p>
              </div>
            </div>

            {/* Thumbnails Strip */}
            {totalImages > 1 && (
              <div className="flex gap-2 overflow-x-auto border-t border-white/10 bg-black/50 p-3">
                {project.images.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => {
                      setImgIndex(i);
                      setZoomed(false);
                    }}
                    className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition cursor-pointer ${
                      i === imgIndex
                        ? 'border-[#F2A84B] opacity-100'
                        : 'border-transparent opacity-55 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Project Dossier Details */}
          <div className="flex flex-col border-t border-white/10 p-5 sm:p-7 lg:col-span-5 lg:border-t-0 lg:border-s xl:col-span-4">
            {project.highlightMetric && (
              <div className="mb-4 text-sm font-bold text-[#F2A84B]">
                {project.highlightMetric[lang]}
              </div>
            )}

            <p className="text-sm font-medium text-slate-300">
              {project.subtitle[lang]}
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-300/90">
              {project.description[lang]}
            </p>

            <div className="mt-7 border-t border-white/10 pt-6">
              <h4 className="font-display text-xs font-bold uppercase tracking-widest text-[#F2A84B]">
                {UI.modal.scopeTitle[lang]}
              </h4>
              <ul className="mt-3.5 space-y-2.5">
                {project.scopePoints[lang].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F2A84B]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Previous / Next Milestone */}
            <div className="mt-auto grid grid-cols-2 gap-2.5 border-t border-white/10 pt-6">
              <button
                type="button"
                disabled={!prevProject}
                onClick={() => prevProject && onSelectProject(prevProject)}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/5 px-3 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-[#F2A84B]/50 hover:bg-white/10 disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
              >
                {isRtl ? (
                  <ArrowRight className="h-3.5 w-3.5" />
                ) : (
                  <ArrowLeft className="h-3.5 w-3.5" />
                )}
                <span>{UI.modal.prevProject[lang]}</span>
              </button>

              <button
                type="button"
                disabled={!nextProject}
                onClick={() => nextProject && onSelectProject(nextProject)}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/5 px-3 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-[#F2A84B]/50 hover:bg-white/10 disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
              >
                <span>{UI.modal.nextProject[lang]}</span>
                {isRtl ? (
                  <ArrowLeft className="h-3.5 w-3.5" />
                ) : (
                  <ArrowRight className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
