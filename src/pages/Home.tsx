import React from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight, Download, ExternalLink, Github } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { ProfilePhoto } from '../components/ProfilePhoto';
import { personalInfo, projectsData, certificatesData } from '../data/portfolioData';

export const Home: React.FC = () => {
  return (
    <PageTransition>
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-20">
        {/* Hero */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
          <div className="md:col-span-7 space-y-6">
            <p className="text-sm font-medium text-[#134E4A]">
              {personalInfo.year} {personalInfo.course} · Greater Noida
            </p>

            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-tight text-[#1A1D21] leading-[1.1]">
              {personalInfo.name}
            </h1>

            <p className="text-base sm:text-lg text-[#4B525A] leading-relaxed max-w-xl">
              {personalInfo.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <NavLink
                to="/projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-medium bg-[#134E4A] text-white hover:bg-[#0D3B38] transition-colors whitespace-nowrap"
              >
                View Projects
                <ArrowRight className="w-4 h-4" />
              </NavLink>

              <a
                href={personalInfo.resumeUrl}
                download="Nidhi_Kumari_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-medium border border-[#DFD9CE] bg-white text-[#1A1D21] hover:bg-[#F2EFE9] transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-sm text-[#4B525A]">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#134E4A] underline-offset-4 hover:underline transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#134E4A] underline-offset-4 hover:underline transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="hover:text-[#134E4A] underline-offset-4 hover:underline transition-colors"
              >
                {personalInfo.email}
              </a>
            </div>
          </div>

          <div className="md:col-span-5 flex md:justify-end">
            <ProfilePhoto caption="Nidhi Kumari · B.Tech CSDS, GL Bajaj ITM" />
          </div>
        </section>

        {/* Selected Work Summary */}
        <section className="pt-14 border-t border-[#DFD9CE] space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#1A1D21]">
                Selected Work
              </h2>
              <p className="text-sm sm:text-base text-[#4B525A]">
                Three projects across full-stack web development, AI research, and assistive hardware.
              </p>
            </div>
            <NavLink
              to="/projects"
              className="text-sm font-medium text-[#134E4A] hover:text-[#0D3B38] underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Read full project notes
            </NavLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projectsData.map((project) => (
              <article
                key={project.id}
                className="flex flex-col h-full bg-[#FFFFFF] rounded-lg border border-[#DFD9CE] overflow-hidden"
              >
                <div className="relative h-40 w-full shrink-0 bg-[#F2EFE9] border-b border-[#DFD9CE] overflow-hidden">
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
                        } transition-transform duration-300 group-hover:scale-[1.03]`}
                      />
                      <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded bg-[#1A1D21]/85 text-white text-xs font-medium opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                        Live site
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

                <div className="flex-1 flex flex-col justify-between p-5 space-y-4">
                  <div className="space-y-1.5">
                    <p className="text-xs text-[#4B525A]">{project.category}</p>
                    <h3 className="font-serif-display text-xl font-medium text-[#1A1D21]">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#4B525A] leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#DFD9CE] flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#134E4A] hover:text-[#0D3B38] underline underline-offset-4"
                      >
                        Live Website
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#1A1D21] hover:text-[#134E4A] underline-offset-4 hover:underline"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Compact Certifications Index */}
        <section className="pt-14 border-t border-[#DFD9CE] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#1A1D21]">
                Certifications
              </h2>
              <p className="text-sm sm:text-base text-[#4B525A]">
                {certificatesData.length} verified courses completed through Cisco Networking Academy.
              </p>
            </div>
            <NavLink
              to="/certifications"
              className="text-sm font-medium text-[#134E4A] hover:text-[#0D3B38] underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              View certificates
            </NavLink>
          </div>

          <ul className="divide-y divide-[#DFD9CE] border-y border-[#DFD9CE]">
            {certificatesData.map((cert) => (
              <li
                key={cert.id}
                className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6"
              >
                <span className="font-medium text-[#1A1D21]">{cert.title}</span>
                <span className="text-sm text-[#4B525A] tabular-nums shrink-0">
                  {cert.issuer} · {cert.date}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageTransition>
  );
};
