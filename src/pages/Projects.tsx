import React, { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectModal } from '../components/ProjectModal';
import { projectsData } from '../data/portfolioData';
import { ProjectItem } from '../types';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <PageTransition>
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-12">
        <SectionHeading
          kicker="Projects"
          title="Selected Projects"
          subtitle="3 projects spanning full-stack web development, fairness-aware AI research, and assistive hardware."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project) => (
            <article
              key={project.id}
              className="flex flex-col h-full bg-[#FFFFFF] rounded-2xl border border-[#F0DCCE] overflow-hidden shadow-[0_8px_28px_-20px_rgba(24,22,21,0.18)] transition-colors hover:border-[#DFB89F]"
            >
              {/* Fixed-height image frame */}
              <div className="relative h-48 w-full shrink-0 bg-[#FCEFE6] border-b border-[#F0DCCE] overflow-hidden">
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
                      } transition-transform duration-300 group-hover:scale-[1.03]`}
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

              {/* Card Body */}
              <div className="flex-1 flex flex-col justify-between p-5 space-y-5">
                <div className="space-y-3">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[#C24D2B]">{project.category}</p>
                    <h2 className="text-2xl font-bold tracking-tight text-[#181615] leading-snug">
                      {project.title}
                    </h2>
                    <p className="text-sm font-medium text-[#594E48]">{project.subtitle}</p>
                  </div>

                  <p className="text-sm text-[#594E48] leading-relaxed">
                    {project.description}
                  </p>

                  <ul className="space-y-1.5 list-disc list-inside text-sm text-[#594E48] leading-snug">
                    {project.keyFeatures.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#FCEFE6] text-[#594E48] border border-[#F0DCCE]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-[#F0DCCE] space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[120px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold bg-[#C24D2B] text-white hover:bg-[#A63D1F] transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live Website
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[100px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold border border-[#E6CBB9] bg-white text-[#181615] hover:bg-[#FCEFE6] transition-colors whitespace-nowrap"
                    >
                      <Github className="w-3.5 h-3.5" />
                      GitHub
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="w-full py-2 rounded-full text-sm font-semibold text-[#C24D2B] bg-[#FCEFE6] hover:bg-[#FDE7DC] transition-colors cursor-pointer"
                  >
                    Project details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </PageTransition>
  );
};
