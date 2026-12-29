import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';
import { ProjectModal } from '../components/ProjectModal';
import { projectsData } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { Github, ExternalLink, Eye, Check, ShoppingCart, Microscope, Glasses, Code2 } from 'lucide-react';

const getProjectIcon = (projectId: string) => {
  switch (projectId) {
    case 'smartcart':
      return <ShoppingCart className="w-7 h-7 text-[#88B8B3] mx-auto mb-1.5" />;
    case 'sama-derma':
      return <Microscope className="w-7 h-7 text-[#88B8B3] mx-auto mb-1.5" />;
    case 'smart-ai-glasses':
      return <Glasses className="w-7 h-7 text-[#88B8B3] mx-auto mb-1.5" />;
    default:
      return <Code2 className="w-7 h-7 text-[#88B8B3] mx-auto mb-1.5" />;
  }
};

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <PageTransition>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-12">
        
        <SectionHeading
          badge="Featured Portfolio Works"
          title="Projects & Contributions"
          subtitle="Explore key web development, fairness-aware AI research, and assistive technology projects built by Nidhi Kumari."
        />

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 0.15}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[#061925] text-[#F7F8F7] rounded-3xl border border-[#07323D] hover:border-[#88B8B3]/60 p-6 flex flex-col justify-between overflow-hidden group transition-colors duration-300 hover:bg-[#07323D] shadow-md h-full"
              >
                <div>
                  {/* Project Preview Image Frame */}
                  <div className="relative h-44 w-full shrink-0 bg-white rounded-2xl border border-[#D2D7D8]/40 overflow-hidden mb-5 group-hover:border-[#88B8B3]/80 transition-colors">
                    {project.image ? (
                      project.imageLinkUrl ? (
                        <a
                          href={project.imageLinkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={project.imageLinkAriaLabel || `Open ${project.title} website in a new tab`}
                          className="absolute inset-0 block w-full h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#88B8B3]"
                        >
                          <img
                            src={project.image}
                            alt={project.imageAlt || project.title}
                            className={`w-full h-full object-cover ${
                              project.imagePosition === 'top' ? 'object-top' : 'object-center'
                            } transition-transform duration-500 group-hover:scale-105`}
                          />
                        </a>
                      ) : (
                        <img
                          src={project.image}
                          alt={project.imageAlt || project.title}
                          className={`absolute inset-0 w-full h-full object-cover ${
                            project.imagePosition === 'top' ? 'object-top' : 'object-center'
                          } transition-transform duration-500 group-hover:scale-105`}
                        />
                      )
                    ) : (
                      <div className="w-full h-full bg-[#07323D] flex flex-col items-center justify-center p-4 text-center">
                        {getProjectIcon(project.id)}
                        <p className="text-xs font-semibold text-[#D2D7D8]">
                          {project.imagePlaceholderText}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Card Text Content */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-[#527779] text-[#F7F8F7] px-2.5 py-1 rounded-md">
                        {project.category}
                      </span>
                      {project.role && (
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-[#061925] text-[#88B8B3] px-2.5 py-1 rounded-md border border-[#88B8B3]/30">
                          {project.role}
                        </span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#F7F8F7] group-hover:text-[#88B8B3] transition-colors">
                        {project.title}
                      </h3>
                      {project.subtitle && (
                        <p className="text-xs font-semibold text-[#88B8B3]">
                          {project.subtitle}
                        </p>
                      )}
                    </div>

                    <p className="text-[#D2D7D8] text-xs sm:text-sm leading-relaxed">
                      {project.description}
                    </p>

                    {/* Highlights Bullet List */}
                    <div className="space-y-1.5 pt-2">
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-[#88B8B3]">Key Highlights</h4>
                      <ul className="space-y-1.5">
                        {project.keyFeatures.map((feat, fIdx) => (
                          <li key={fIdx} className="text-xs text-[#D2D7D8] flex items-start gap-2 leading-snug">
                            <Check className="w-3.5 h-3.5 text-[#88B8B3] flex-shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technology Badges */}
                    <div className="pt-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="text-[10px] font-bold bg-[#527779] text-[#F7F8F7] px-2.5 py-1 rounded-md">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-5 mt-6 border-t border-[#07323D] group-hover:border-[#527779] transition-colors space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.liveUrl && (
                      <motion.a
                        whileHover={{ y: -2, scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        transition={{ duration: 0.2 }}
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[120px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-[#061925] bg-[#88B8B3] hover:bg-[#F7F8F7] transition-colors shadow-2xs"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Website</span>
                      </motion.a>
                    )}

                    {project.githubUrl && (
                      <motion.a
                        whileHover={{ y: -2, scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        transition={{ duration: 0.2 }}
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[110px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-[#F7F8F7] bg-[#07323D] hover:bg-[#527779] border border-[#527779]/60 transition-colors"
                      >
                        <Github className="w-3.5 h-3.5 text-[#88B8B3]" />
                        <span>GitHub</span>
                      </motion.a>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ y: -2, scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => setSelectedProject(project)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-[#F7F8F7] bg-[#061925] hover:bg-[#527779] border border-[#527779]/60 transition-colors shadow-2xs cursor-pointer"
                  >
                    <Eye className="w-4 h-4 text-[#88B8B3]" />
                    <span>View Details</span>
                  </motion.button>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Project Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

      </div>
    </PageTransition>
  );
};
