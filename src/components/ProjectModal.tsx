import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ProjectItem } from '../types';
import { X, ExternalLink, Github } from 'lucide-react';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#181615]/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Dialog panel */}
      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] flex flex-col bg-[#FFFFFF] text-[#181615] rounded-2xl border border-[#F0DCCE] shadow-2xl overflow-hidden">
        {/* Sticky header with close button */}
        <div className="shrink-0 flex items-start justify-between gap-4 px-6 py-5 border-b border-[#F0DCCE] bg-[#FFF7F2]">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#C24D2B]">{project.category}</p>
            <h2
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#181615] leading-tight mt-0.5"
            >
              {project.title}
            </h2>
            <p className="text-sm text-[#594E48] mt-1">{project.subtitle}</p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#F0DCCE] bg-white text-[#181615] hover:bg-[#FCEFE6] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 min-h-0 overflow-y-auto px-6 py-6 space-y-6">
          <div className="relative h-56 sm:h-64 w-full shrink-0 rounded-xl overflow-hidden border border-[#F0DCCE] bg-[#FCEFE6]">
            {project.imageLinkUrl ? (
              <a
                href={project.imageLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={project.imageLinkAriaLabel || `Open ${project.title} live website in a new tab`}
                className="group absolute inset-0 block w-full h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C24D2B]"
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${
                    project.imagePosition === 'top' ? 'object-top' : 'object-center'
                  } transition-transform duration-300 group-hover:scale-[1.02]`}
                />
                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#181615]/88 text-white text-xs font-medium opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                  Open live site
                  <ExternalLink className="w-3 h-3" />
                </span>
              </a>
            ) : (
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover ${
                  project.imagePosition === 'top' ? 'object-top' : 'object-center'
                }`}
              />
            )}
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-bold text-[#181615]">Overview</h3>
            <p className="text-sm sm:text-base text-[#594E48] leading-relaxed">
              {project.fullDescription}
            </p>
            {project.note && (
              <p className="mt-3 text-sm text-[#9B3B1E] bg-[#FDE7DC] border border-[#F4C8B3] rounded-xl px-4 py-2.5">
                {project.note}
              </p>
            )}
          </div>

          <div className="space-y-2.5">
            <h3 className="text-lg font-bold text-[#181615]">Highlights</h3>
            <ul className="space-y-2 list-disc list-inside text-sm text-[#594E48] leading-relaxed">
              {project.keyFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 pt-3 border-t border-[#F0DCCE]">
            <p className="text-xs font-semibold text-[#594E48]">Technologies</p>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#FCEFE6] text-[#594E48] border border-[#F0DCCE]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky footer actions */}
        <div className="shrink-0 flex flex-wrap items-center justify-end gap-3 px-6 py-4 border-t border-[#F0DCCE] bg-[#FFF7F2]">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-[#C24D2B] text-white hover:bg-[#A63D1F] transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-4 h-4" />
              Live Website
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border border-[#E6CBB9] bg-white text-[#181615] hover:bg-[#FCEFE6] transition-colors whitespace-nowrap"
          >
            <Github className="w-4 h-4" />
            GitHub
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-full text-sm font-medium text-[#594E48] hover:text-[#181615] hover:bg-[#FCEFE6] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
