import { useEffect } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="cyber-chamfer relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/10 bg-[#0D1018] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#0D1018]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="font-mono text-[#00F0FF]">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.role}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle del proyecto"
            className="flex h-10 w-10 items-center justify-center border border-white/10 bg-[#131824] text-slate-300 transition-colors hover:border-[#00F0FF]/50 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ProjectVisual project={project} className="aspect-video w-full border-b border-white/10" />

        <div className="space-y-6 p-6 md:p-8">
          <div>
            <h3
              id="project-modal-title"
              className="text-2xl font-semibold tracking-tight text-white md:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-1.5 text-base text-slate-300">{project.subtitle}</p>
          </div>

          <div className="grid gap-6 border-y border-white/10 py-6 md:grid-cols-2">
            <div>
              <h4 className="text-sm font-semibold text-white">Propósito del producto</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.summary}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Decisiones de arquitectura</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.architectureNote}</p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Capacidades implementadas</h4>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="border border-white/10 bg-[#111520] px-4 py-3 text-sm leading-snug text-slate-200"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <div className="font-mono text-xs text-slate-400">
              {project.stack.join(' · ')}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 border border-white/15 bg-[#131824] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#00F0FF]/60 hover:text-[#00F0FF] whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4" />
                <span>Ver en GitHub</span>
              </a>

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cyber-chamfer-sm inline-flex min-h-[40px] items-center gap-2 bg-[#00F0FF] px-5 py-2 text-sm font-semibold text-[#07080D] transition-transform duration-150 hover:bg-[#3BF4FF] whitespace-nowrap shrink-0"
                >
                  <span>Abrir demo en vivo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
