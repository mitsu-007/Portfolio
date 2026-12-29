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
        className="fixed inset-0 bg-[#1A1D21]/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Dialog panel */}
      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] flex flex-col bg-[#FFFFFF] text-[#1A1D21] rounded-xl border border-[#DFD9CE] shadow-2xl overflow-hidden">
        {/* Sticky header with close button */}
        <div className="shrink-0 flex items-start justify-between gap-4 px-6 py-5 border-b border-[#DFD9CE] bg-[#FAF8F4]">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#134E4A]">{project.category}</p>
            <h2
              id="project-modal-title"
              className="font-serif-display text-2xl sm:text-3xl font-medium text-[#1A1D21] leading-tight mt-0.5"
            >
              {project.title}
            </h2>
            <p className="text-sm text-[#4B525A] mt-1">{project.subtitle}</p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#DFD9CE] bg-white text-[#1A1D21] hover:bg-[#F2EFE9] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 min-h-0 overflow-y-auto px-6 py-6 space-y-6">
          <div className="relative h-56 sm:h-64 w-full shrink-0 rounded-lg overflow-hidden border border-[#DFD9CE] bg-[#F2EFE9]">
            {project.imageLinkUrl ? (
              <a
                href={project.imageLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={project.imageLinkAriaLabel || `Open ${project.title} live website in a new tab`}
                className="group absolute inset-0 block w-full h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#134E4A]"
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${
                    project.imagePosition === 'top' ? 'object-top' : 'object-center'
                  } transition-transform duration-300 group-hover:scale-[1.02]`}
                />
                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#1A1D21]/85 text-white text-xs font-medium opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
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
            <h3 className="font-serif-display text-lg font-medium text-[#1A1D21]">Overview</h3>
            <p className="text-sm sm:text-base text-[#4B525A] leading-relaxed">
              {project.fullDescription}
            </p>
            {project.note && (
              <p className="mt-3 text-sm text-[#134E4A] bg-[#E8F1EF] border border-[#CFE0DC] rounded-md px-3.5 py-2.5">
                {project.note}
              </p>
            )}
          </div>

          <div className="space-y-2.5">
            <h3 className="font-serif-display text-lg font-medium text-[#1A1D21]">Highlights</h3>
            <ul className="space-y-2 list-disc list-inside text-sm text-[#4B525A] leading-relaxed">
              {project.keyFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-[#DFD9CE]">
            <p className="text-xs font-semibold text-[#4B525A]">Technologies</p>
            <p className="text-sm text-[#1A1D21]">{project.technologies.join(' · ')}</p>
          </div>
        </div>

        {/* Sticky footer actions */}
        <div className="shrink-0 flex flex-wrap items-center justify-end gap-3 px-6 py-4 border-t border-[#DFD9CE] bg-[#FAF8F4]">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium bg-[#134E4A] text-white hover:bg-[#0D3B38] transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-4 h-4" />
              Live Website
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium border border-[#DFD9CE] bg-white text-[#1A1D21] hover:bg-[#F2EFE9] transition-colors whitespace-nowrap"
          >
            <Github className="w-4 h-4" />
            GitHub
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-md text-sm font-medium text-[#4B525A] hover:text-[#1A1D21] hover:bg-[#F2EFE9] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
