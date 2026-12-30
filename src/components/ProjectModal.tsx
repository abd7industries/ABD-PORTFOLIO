import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Mail, Maximize2, X, Zap } from 'lucide-react';
import { PROFILE, ProjectItem } from '../data/portfolioData';
import { buildMailtoUrl, formatTechList } from '../utils/portfolio';
import { LightboxImage } from './ImageLightbox';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenImage: (image: LightboxImage) => void;
}

export function ProjectModal({
  project,
  onClose,
  onOpenImage,
}: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      className="m-auto w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-xl border border-[#2C4A75] bg-[#0F1B30] p-0 text-white shadow-2xl"
    >
      {project && (
        <div>
          <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#1E3354] bg-[#EEF2F6]">
            {project.imagePath && !imageError ? (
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
                className="group relative block h-full w-full cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#22D3EE]"
              >
                <img
                  src={project.imagePath}
                  alt={project.imageAlt ?? project.title}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-contain"
                />
                <span className="pointer-events-none absolute bottom-3 left-3 rounded border border-[#1E3354]/60 bg-[#0A1120]/85 px-2 py-0.5 text-[11px] font-medium leading-tight text-[#E2E8F0] backdrop-blur-sm">
                  Concept illustration
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#1E3354]/40 bg-[#0A1120]/85 text-[#67E8F9] shadow-sm transition-colors group-hover:border-[#22D3EE] group-hover:text-white"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </button>
            ) : (
              <div
                aria-hidden="true"
                className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0D1A30] via-[#10203A] to-[#0C2530]"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#22D3EE]/35 bg-[#0A1526] text-[#22D3EE]">
                  <Zap className="h-7 w-7" strokeWidth={1.75} />
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-3.5 top-3.5 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#2C4A75] bg-[#0A1120]/85 text-white backdrop-blur-sm shadow-sm transition-colors hover:border-[#22D3EE] hover:text-[#67E8F9] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-6 md:p-8">
            <p className="inline-flex items-center gap-2 font-mono text-xs tabular-nums text-[#94A3B8]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#22D3EE] solder-dot"
              />
              Project {project.index}
            </p>

            <h3
              id="project-modal-title"
              className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-white"
            >
              {project.title}
            </h3>

            <p className="mt-3.5 text-base leading-relaxed text-[#CBD5E1]">
              {project.description}
            </p>

            {project.tech.length > 0 && (
              <div className="mt-6 border-t border-[#1E3354] pt-5">
                <p className="text-xs font-semibold tracking-[0.02em] text-[#67E8F9]">
                  Technologies
                </p>
                <p className="mt-2 text-sm text-[#E2E8F0]">
                  {formatTechList(project.tech)}
                </p>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#1E3354] pt-6">
              <a
                href={buildMailtoUrl(
                  PROFILE.contact.email,
                  `Question about ${project.title}`
                )}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md accent-gradient px-4 py-2 text-sm font-semibold text-white transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Ask about this project</span>
              </a>

              <a
                href={PROFILE.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-[#2C4A75] bg-[#122038] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#22D3EE] hover:text-[#67E8F9] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
              >
                <span>GitHub profile</span>
                <ArrowUpRight className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
