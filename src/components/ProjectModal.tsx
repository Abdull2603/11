import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE, type ProjectItem } from '../data/portfolio';
import { WindowFrame } from './WindowFrame';

interface ProjectModalProps {
  project: ProjectItem | null;
  projects: ProjectItem[];
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectModal({
  project,
  projects,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        const index = projects.findIndex((p) => p.id === project.id);
        const next = projects[(index + 1) % projects.length];
        if (next) onSelectProject(next);
      } else if (event.key === 'ArrowLeft') {
        const index = projects.findIndex((p) => p.id === project.id);
        const prev = projects[(index - 1 + projects.length) % projects.length];
        if (prev) onSelectProject(prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, projects, onClose, onSelectProject]);

  if (!project) return null;

  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl my-auto"
        onClick={(event) => event.stopPropagation()}
      >
        <WindowFrame
          onCloseClick={onClose}
          closeLabel="Close project preview"
          rightContent={
            <div className="flex items-center gap-4">
              <span className="font-mono text-[12px] leading-[16px] text-outline hidden sm:inline">
                {project.windowFile}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          }
        >
          <div className="p-6 md:p-8 flex flex-col gap-6 max-h-[82vh] overflow-y-auto">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2 text-[13px] leading-[18px] text-outline tabular-nums">
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
                <span aria-hidden="true">·</span>
                <span>{project.role}</span>
              </div>
              <h2
                id="modal-project-title"
                className="font-headline text-[24px] leading-[32px] md:text-[32px] md:leading-[40px] tracking-[-0.4px] font-medium text-on-surface"
              >
                {project.title}
              </h2>
            </div>

            <div className="rounded-[16px] overflow-hidden bg-surface-container-lowest border border-outline-variant aspect-video">
              {imageFailed ? (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-surface-container-lowest via-surface-container-low to-surface-container p-6 text-center">
                  <Layers className="w-8 h-8 text-outline" aria-hidden="true" />
                  <span className="font-headline text-[16px] font-medium text-on-surface">
                    {project.title}
                  </span>
                </div>
              ) : (
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="md:col-span-2 flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] uppercase font-medium text-outline">
                    Overview
                  </span>
                  <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                    {project.overview}
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] uppercase font-medium text-outline">
                    Key Highlights
                  </span>
                  <ul className="flex flex-col gap-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="font-body text-[15px] leading-[22px] text-on-surface-variant flex items-start gap-2.5"
                      >
                        <span className="text-outline select-none" aria-hidden="true">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] uppercase font-medium text-outline">
                    Technologies
                  </span>
                  <p className="font-body text-[15px] leading-[22px] text-on-surface">
                    {project.stack.join(' · ')}
                  </p>
                </div>

                <div className="flex flex-col gap-2 pt-2 border-t border-outline-variant">
                  <a
                    href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                      `Project Inquiry: ${project.title}`,
                    )}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-primary text-on-primary font-label text-[14px] leading-[20px] font-medium hover:bg-primary-container transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <span>Discuss Similar Project</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-outline-variant gap-4">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors font-label text-[14px] font-medium whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <span className="font-label text-[12px] text-outline tabular-nums">
                0{currentIndex + 1} / 0{projects.length}
              </span>

              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors font-label text-[14px] font-medium whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </WindowFrame>
      </div>
    </div>
  );
}
