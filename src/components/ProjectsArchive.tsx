import React, { useMemo, useState } from 'react';
import {
  Search,
  LayoutGrid,
  Clock,
  Table2,
  ArrowUpDown,
  ArrowUpRight,
  ArrowUpLeft,
  Image as ImageIcon,
  RotateCcw,
} from 'lucide-react';
import {
  Language,
  ProjectCategory,
  ProjectItem,
  PROJECTS,
  UI,
} from '../data/shieldData';

interface ProjectsArchiveProps {
  lang: Language;
  onSelectProject: (project: ProjectItem) => void;
}

type ViewMode = 'grid' | 'timeline' | 'table';

const CATEGORY_ORDER: ProjectCategory[] = [
  'all',
  'cement',
  'steel',
  'bulk-handling',
  'heavy-maintenance',
  'conferences',
];

const ProjectImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
}> = ({ src, alt, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#1F206E]/30 to-[#D98824]/20 text-slate-400 ${className}`}
      >
        <ImageIcon className="h-8 w-8 opacity-60" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const ProjectsArchive: React.FC<ProjectsArchiveProps> = ({
  lang,
  onSelectProject,
}) => {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [search, setSearch] = useState('');
  const [oldestFirst, setOldestFirst] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const isRtl = lang === 'ar';

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = PROJECTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (!q) return true;
      const haystack = [
        p.title.en,
        p.title.ar,
        p.subtitle.en,
        p.subtitle.ar,
        p.sector.en,
        p.sector.ar,
        p.description.en,
        p.description.ar,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
    return [...list].sort((a, b) =>
      oldestFirst ? a.order - b.order : b.order - a.order
    );
  }, [category, search, oldestFirst]);

  const formatNum = (n: number) => String(n).padStart(2, '0');

  const handleReset = () => {
    setCategory('all');
    setSearch('');
    setOldestFirst(true);
  };

  return (
    <section id="operations" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between reveal">
          <div className="max-w-2xl">
            <h2
              className="font-display text-3xl font-bold tracking-[-0.025em] text-slate-900 dark:text-white sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              {UI.operations.title[lang]}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              {UI.operations.subtitle[lang]}
            </p>
          </div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
            {formatNum(filteredProjects.length)} / {formatNum(PROJECTS.length)}
          </p>
        </div>

        {/* Control Bar (Glassmorphic) */}
        <div className="glass-panel mb-10 rounded-2xl p-4 sm:p-5 reveal">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Input */}
            <div className="relative flex-1 lg:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={UI.operations.searchPlaceholder[lang]}
                className="w-full rounded-xl border border-slate-900/10 bg-white/70 py-2.5 ps-10 pe-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#D98824] dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#F2A84B]"
              />
            </div>

            {/* Sort + View Toggle */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setOldestFirst((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-900/10 bg-white/70 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#D98824]/60 hover:text-slate-950 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-[#F2A84B]/60 dark:hover:text-white whitespace-nowrap cursor-pointer"
              >
                <ArrowUpDown className="h-3.5 w-3.5 text-[#D98824] dark:text-[#F2A84B]" />
                <span>
                  {oldestFirst
                    ? UI.operations.oldestFirst[lang]
                    : UI.operations.newestFirst[lang]}
                </span>
              </button>

              <div className="flex items-center rounded-xl border border-slate-900/10 bg-white/60 p-1 dark:border-white/10 dark:bg-white/[0.05]">
                {(
                  [
                    { id: 'grid', Icon: LayoutGrid, label: UI.operations.views.grid[lang] },
                    { id: 'timeline', Icon: Clock, label: UI.operations.views.timeline[lang] },
                    { id: 'table', Icon: Table2, label: UI.operations.views.table[lang] },
                  ] as const
                ).map(({ id, Icon, label }) => {
                  const active = viewMode === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setViewMode(id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#1F206E] text-white shadow-sm dark:bg-[#F2A84B] dark:text-slate-950'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-slate-900/8 pt-4 dark:border-white/8">
            {CATEGORY_ORDER.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#D98824] text-slate-950 shadow-sm dark:bg-[#F2A84B]'
                      : 'text-slate-600 hover:bg-slate-900/5 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/8 dark:hover:text-white'
                  }`}
                >
                  {UI.operations.categories[cat][lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="glass-panel rounded-2xl px-6 py-16 text-center">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {UI.operations.emptyState[lang]}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#1F206E] px-5 py-2.5 text-xs font-semibold text-white transition hover:brightness-110 dark:bg-[#F2A84B] dark:text-slate-950 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{UI.operations.resetFilters[lang]}</span>
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          /* GRID VIEW */
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="group glass-panel glass-sheen flex flex-col overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-[#D98824]/45 dark:hover:border-[#F2A84B]/45 cursor-pointer"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                  <ProjectImage
                    src={project.coverImage}
                    alt={project.title[lang]}
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  {project.highlightMetric && (
                    <span className="absolute bottom-3 start-3 rounded-md bg-slate-950/70 px-2.5 py-1 text-xs font-semibold text-[#F2A84B] backdrop-blur-md">
                      {project.highlightMetric[lang]}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  {/* Quiet unboxed inline metadata */}
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                    <span className="font-bold text-[#D98824] dark:text-[#F2A84B]">
                      {formatNum(project.order)}
                    </span>
                    <span className="mx-1.5 opacity-45">·</span>
                    <span>{project.sector[lang]}</span>
                    <span className="mx-1.5 opacity-45">·</span>
                    <span>
                      {project.images.length} {UI.operations.photosLabel[lang]}
                    </span>
                  </p>

                  <h3
                    className="mt-2.5 font-display text-lg font-bold leading-snug text-slate-900 transition group-hover:text-[#1F206E] dark:text-white dark:group-hover:text-[#F2A84B]"
                    style={{ textWrap: 'balance' }}
                  >
                    {project.title[lang]}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.subtitle[lang]}
                  </p>

                  <div className="mt-auto flex items-center justify-between border-t border-slate-900/8 pt-4 text-xs font-semibold text-[#1F206E] dark:border-white/8 dark:text-[#F2A84B]">
                    <span>{UI.operations.inspectProject[lang]}</span>
                    {isRtl ? (
                      <ArrowUpLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : viewMode === 'timeline' ? (
          /* TIMELINE VIEW */
          <div className="relative space-y-6 before:absolute before:inset-y-2 before:start-5 before:w-px before:bg-gradient-to-b before:from-[#D98824] before:via-[#4550D6]/50 before:to-transparent md:before:start-1/2">
            {filteredProjects.map((project, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={project.id}
                  className={`relative flex flex-col md:flex-row ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Milestone Node */}
                  <div className="absolute top-6 start-5 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#D98824] bg-[#F4F5F8] text-xs font-bold text-[#1F206E] shadow-md dark:border-[#F2A84B] dark:bg-[#080B12] dark:text-[#F2A84B] md:start-1/2 rtl:translate-x-1/2 tabular-nums">
                    {formatNum(project.order)}
                  </div>

                  {/* Card Container */}
                  <div
                    className={`ps-14 md:w-1/2 md:ps-0 ${
                      isEven ? 'md:pe-10' : 'md:ps-10'
                    }`}
                  >
                    <article
                      onClick={() => onSelectProject(project)}
                      className="group glass-panel glass-sheen overflow-hidden rounded-2xl p-5 transition duration-300 hover:border-[#D98824]/45 dark:hover:border-[#F2A84B]/45 cursor-pointer"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row">
                        <div className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-slate-900 sm:w-40">
                          <ProjectImage
                            src={project.coverImage}
                            alt={project.title[lang]}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                            {project.sector[lang]}
                            {project.dateLabel ? ` · ${project.dateLabel[lang]}` : ''}
                            {` · ${project.images.length} ${UI.operations.photosLabel[lang]}`}
                          </p>
                          <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 transition group-hover:text-[#1F206E] dark:text-white dark:group-hover:text-[#F2A84B]">
                            {project.title[lang]}
                          </h3>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                            {project.subtitle[lang]}
                          </p>
                          <div className="mt-3 flex items-center gap-1.5">
                            {project.images.slice(0, 4).map((img, i) => (
                              <div
                                key={`${project.id}-mini-${i}`}
                                className="h-7 w-9 overflow-hidden rounded-md border border-slate-900/10 dark:border-white/10"
                              >
                                <ProjectImage
                                  src={img.src}
                                  alt=""
                                  className="h-full w-full object-cover"
                                />
                              </div>
                            ))}
                            {project.images.length > 4 && (
                              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                                +{project.images.length - 4}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* LEDGER / TABLE VIEW */
          <div className="glass-panel overflow-hidden rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-start">
                <thead>
                  <tr className="border-b border-slate-900/10 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-white/10 dark:text-slate-400">
                    <th className="px-5 py-4 text-start w-16">
                      {UI.operations.tableHeaders.index[lang]}
                    </th>
                    <th className="px-5 py-4 text-start">
                      {UI.operations.tableHeaders.project[lang]}
                    </th>
                    <th className="px-5 py-4 text-start">
                      {UI.operations.tableHeaders.sector[lang]}
                    </th>
                    <th className="px-5 py-4 text-start w-28">
                      {UI.operations.tableHeaders.media[lang]}
                    </th>
                    <th className="px-5 py-4 text-end w-32">
                      {UI.operations.tableHeaders.action[lang]}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900/6 dark:divide-white/6">
                  {filteredProjects.map((project) => (
                    <tr
                      key={project.id}
                      onClick={() => onSelectProject(project)}
                      className="group transition hover:bg-slate-900/[0.03] dark:hover:bg-white/[0.04] cursor-pointer"
                    >
                      <td className="px-5 py-4 font-display text-sm font-bold text-[#D98824] dark:text-[#F2A84B] tabular-nums">
                        {formatNum(project.order)}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3.5">
                          <div className="h-11 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-900">
                            <ProjectImage
                              src={project.coverImage}
                              alt={project.title[lang]}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div>
                            <div className="font-display text-sm font-bold text-slate-900 transition group-hover:text-[#1F206E] dark:text-white dark:group-hover:text-[#F2A84B]">
                              {project.title[lang]}
                            </div>
                            <div className="mt-0.5 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
                              {project.subtitle[lang]}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-xs font-medium text-slate-700 dark:text-slate-300">
                        {project.sector[lang]}
                      </td>
                      <td className="px-5 py-4 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                        {project.images.length} {UI.operations.photosLabel[lang]}
                      </td>
                      <td className="px-5 py-4 text-end">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F206E] dark:text-[#F2A84B]">
                          <span>{UI.operations.inspectProject[lang]}</span>
                          {isRtl ? (
                            <ArrowUpLeft className="h-3.5 w-3.5" />
                          ) : (
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          )}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
