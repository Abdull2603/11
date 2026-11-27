import { ArrowUpRight, Layers } from 'lucide-react';
import { useState } from 'react';
import type { ProjectItem } from '../data/portfolio';
import { WindowFrame } from './WindowFrame';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className="group block w-full text-left rounded-[20px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
      aria-label={`Open ${project.title} details`}
    >
      <WindowFrame
        className="transition-colors duration-220 ease-[cubic-bezier(0.2,0,0,1)] group-hover:border-outline group-hover:bg-surface-container"
        rightContent={
          <ArrowUpRight
            className="w-4 h-4 text-outline group-hover:text-on-surface transition-colors duration-150"
            aria-hidden="true"
          />
        }
      >
        <div className="p-6 md:p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-[24px] leading-[32px] md:text-[28px] md:leading-[36px] tracking-[-0.4px] font-medium text-on-surface">
              {project.title}
            </h2>
            <p className="font-body text-[15px] leading-[22px] font-normal text-on-surface-variant">
              {project.summary}
            </p>
          </div>

          <div className="rounded-[16px] overflow-hidden bg-surface-container-lowest border border-outline-variant aspect-video">
            {imageFailed ? (
              <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-surface-container-lowest via-surface-container-low to-surface-container p-6 text-center">
                <Layers className="w-8 h-8 text-outline" aria-hidden="true" />
                <span className="font-headline text-[16px] font-medium text-on-surface">
                  {project.title}
                </span>
                <span className="font-body text-[13px] text-outline">{project.category}</span>
              </div>
            ) : (
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="w-full h-full object-cover transition-transform duration-220 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.01]"
              />
            )}
          </div>
        </div>
      </WindowFrame>
    </button>
  );
}
