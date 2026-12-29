import React from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Download, ExternalLink, Github } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { ProfilePhoto } from '../components/ProfilePhoto';
import { SkillsSection } from '../components/SkillsSection';
import { personalInfo, projectsData, certificatesData, RESUME_URL } from '../data/portfolioData';

export const Home: React.FC = () => {
  return (
    <PageTransition>
      <div className="overflow-x-clip">
        {/* Hero with soft peach/coral glow on the right */}
        <section className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[520px] h-[520px] max-w-[90vw] rounded-full bg-[radial-gradient(circle_at_center,rgba(246,169,135,0.38)_0%,rgba(255,221,199,0.22)_45%,rgba(255,247,242,0)_72%)]"
          />

          <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="md:col-span-7 space-y-6">
                <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight text-[#181615] leading-[1.08] break-words">
                  Hi, I’m{' '}
                  <span className="text-[#D4552E]">Nidhi Kumari.</span>
                </h1>

                <p className="text-lg sm:text-xl font-medium text-[#181615] leading-snug max-w-xl">
                  B.Tech Computer Science &amp; Data Science student based in Greater Noida, India.
                </p>

                <p className="text-base text-[#594E48] leading-relaxed max-w-xl">
                  {personalInfo.summary}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <NavLink
                    to="/projects"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-[#C24D2B] text-white hover:bg-[#A63D1F] shadow-[0_10px_24px_-10px_rgba(194,77,43,0.6)] transition-colors whitespace-nowrap"
                  >
                    View Projects
                    <ArrowRight className="w-4 h-4" />
                  </NavLink>

                  <a
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border border-[#E6CBB9] bg-white text-[#181615] hover:bg-[#FCEFE6] transition-colors whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" />
                    Download Resume
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-[#594E48]">
                  <a
                    href={personalInfo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium hover:text-[#C24D2B] underline-offset-4 hover:underline transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                  <a
                    href={personalInfo.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium hover:text-[#C24D2B] underline-offset-4 hover:underline transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    LinkedIn
                  </a>
                </div>
              </div>

              <div className="md:col-span-5 flex justify-center md:justify-end">
                <ProfilePhoto size="hero" />
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-12 sm:pb-16 space-y-20 sm:space-y-24">
          {/* Selected Work */}
          <section className="pt-14 border-t border-[#F0DCCE] space-y-9">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C24D2B]">
                  Selected Work
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#181615]">
                  Featured Projects
                </h2>
              </div>
              <NavLink
                to="/projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border border-[#E6CBB9] bg-white text-[#181615] hover:bg-[#FCEFE6] hover:border-[#D9B199] transition-colors whitespace-nowrap shrink-0 w-fit"
              >
                View all projects
                <ArrowRight className="w-4 h-4" />
              </NavLink>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {projectsData.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col h-full bg-[#FFFFFF] rounded-2xl border border-[#F0DCCE] overflow-hidden shadow-[0_10px_30px_-22px_rgba(24,22,21,0.22)] transition-all hover:border-[#DFB89F] hover:shadow-[0_16px_36px_-22px_rgba(194,77,43,0.22)]"
                >
                  {/* Rounded image with category pill overlay */}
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
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FFF7F2]/92 backdrop-blur-xs text-[#181615] text-[11px] font-semibold border border-[#F0DCCE]/80 shadow-xs">
                          {project.category}
                        </span>
                        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#181615]/88 text-white text-xs font-medium opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                          Open live site
                          <ExternalLink className="w-3 h-3" />
                        </span>
                      </a>
                    ) : (
                      <>
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          referrerPolicy="no-referrer"
                          className={`absolute inset-0 w-full h-full object-cover ${
                            project.imagePosition === 'top' ? 'object-top' : 'object-center'
                          }`}
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FFF7F2]/92 backdrop-blur-xs text-[#181615] text-[11px] font-semibold border border-[#F0DCCE]/80 shadow-xs">
                          {project.category}
                        </span>
                      </>
                    )}
                  </div>

                  <div className="flex-1 flex flex-col justify-between p-5 space-y-5">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="text-xl font-bold tracking-tight text-[#181615] leading-snug">
                            {project.title}
                          </h3>
                          <p className="text-xs font-medium text-[#594E48] mt-0.5">
                            {project.subtitle}
                          </p>
                        </div>
                        <NavLink
                          to="/projects"
                          aria-label={`View ${project.title} details`}
                          className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E6CBB9] bg-[#FFF7F2] text-[#181615] hover:bg-[#C24D2B] hover:border-[#C24D2B] hover:text-white transition-colors"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </NavLink>
                      </div>

                      <p className="text-sm text-[#594E48] leading-relaxed pt-1">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-[#F0DCCE] flex flex-wrap items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-[#C24D2B] text-white hover:bg-[#A63D1F] transition-colors whitespace-nowrap"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Live Website
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border border-[#E6CBB9] bg-white text-[#181615] hover:bg-[#FCEFE6] transition-colors whitespace-nowrap"
                      >
                        <Github className="w-3.5 h-3.5" />
                        GitHub
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Compact Certifications List */}
          <section className="pt-14 border-t border-[#F0DCCE] space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C24D2B]">
                  Learning
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#181615]">
                  Certifications
                </h2>
                <p className="text-sm sm:text-base text-[#594E48]">
                  {certificatesData.length} verified courses completed through Cisco Networking Academy.
                </p>
              </div>
              <NavLink
                to="/certifications"
                className="text-sm font-semibold text-[#C24D2B] hover:text-[#A63D1F] underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                View certificates
              </NavLink>
            </div>

            <ul className="divide-y divide-[#F0DCCE] border-y border-[#F0DCCE]">
              {certificatesData.map((cert) => (
                <li
                  key={cert.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6"
                >
                  <span className="font-semibold text-[#181615]">{cert.title}</span>
                  <span className="text-sm text-[#594E48] tabular-nums shrink-0">
                    {cert.issuer} · {cert.date}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Full Skills Section */}
          <SkillsSection id="skills" showHeader />
        </div>
      </div>
    </PageTransition>
  );
};
