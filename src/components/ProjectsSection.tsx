import { useMemo, useState } from 'react';
import { ArrowUpRight, Maximize2, Zap } from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolioData';
import {
  filterProjects,
  formatTechList,
  getCategoryCounts,
} from '../utils/portfolio';
import { LightboxImage } from './ImageLightbox';
import { SectionTraces } from './SectionTraces';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenImage: (image: LightboxImage) => void;
}

export function ProjectsSection({
  onSelectProject,
  onOpenImage,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const counts = useMemo(() => getCategoryCounts(PROJECTS), []);
  const visibleProjects = useMemo(
    () => filterProjects(PROJECTS, activeCategory),
    [activeCategory]
  );

  const handleImageError = (projectId: string) => {
    setFailedImages((prev) => ({ ...prev, [projectId]: true }));
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden border-b border-[#1E3354] bg-[#0A1120]"
    >
      <SectionTraces variant="right" />

      <div className="relative mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id="projects-heading"
              className="font-display text-2xl font-semibold tracking-[-0.02em] text-white md:text-3xl"
            >
              Projects
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#CBD5E1]">
              Selected work across embedded hardware, web apps, and academic study.
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#1E3354] bg-[#0D182C] p-1"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(filter.id)}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE] ${
                    isActive
                      ? 'bg-[#172A49] text-white shadow-[inset_0_1px_0_rgba(34,211,238,0.22)]'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  <span>{filter.label}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-[#22D3EE] font-semibold' : 'text-[#64748B]'
                    }`}
                  >
                    {counts[filter.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Uniform chip-style card grid: every card has identical top aspect-[16/9] frame */}
        <div
          data-testid="projects-grid"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleProjects.map((project) => {
            const hasImage = Boolean(project.imagePath) && !failedImages[project.id];

            return (
              <article
                key={project.id}
                className="chip-card group flex h-full flex-col rounded-xl transition-all duration-200"
              >
                {/* Top media area: exact same 16:9 size across all cards */}
                <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-t-[11px] border-b border-[#1E3354] bg-[#EEF2F6]">
                  {hasImage && project.imagePath ? (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenImage({
                          src: project.imagePath as string,
                          alt: project.imageAlt ?? project.title,
                          title: project.title,
                        })
                      }
                      aria-label={`View larger image for ${project.title}`}
                      className="relative block h-full w-full cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#22D3EE]"
                    >
                      <img
                        src={project.imagePath}
                        alt={project.imageAlt ?? project.title}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(project.id)}
                        className="h-full w-full object-contain transition-transform duration-200 ease-out group-hover:scale-[1.02]"
                      />
                      <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded border border-[#1E3354]/60 bg-[#0A1120]/82 px-2 py-0.5 text-[11px] font-medium leading-tight text-[#E2E8F0] backdrop-blur-sm">
                        Concept illustration
                      </span>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#1E3354]/40 bg-[#0A1120]/80 text-[#67E8F9] backdrop-blur-sm transition-colors group-hover:border-[#22D3EE] group-hover:text-white"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0D1A30] via-[#10203A] to-[#0C2530]"
                    >
                      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#22D3EE]/35 bg-[#0A1526] text-[#22D3EE] shadow-[0_0_24px_-6px_rgba(34,211,238,0.45)]">
                        <Zap className="h-7 w-7" strokeWidth={1.75} />
                      </div>
                    </div>
                  )}
                </div>

                {/* Card content button opening project details */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`View details for ${project.title}`}
                  className="flex flex-1 flex-col justify-between p-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#22D3EE]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-2 font-mono text-xs tabular-nums text-[#94A3B8]">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]/80 solder-dot"
                        />
                        {project.index}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 text-[#64748B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#22D3EE]"
                      />
                    </div>

                    <h3 className="mt-3.5 font-display text-lg font-semibold leading-snug tracking-[-0.015em] text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                      {project.description}
                    </p>
                  </div>

                  {project.tech.length > 0 && (
                    <p className="mt-5 border-t border-[#1E3354] pt-3.5 text-xs leading-relaxed text-[#67E8F9]/90">
                      {formatTechList(project.tech)}
                    </p>
                  )}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
