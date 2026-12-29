import React from 'react';
import { NavLink } from 'react-router-dom';
import { personalInfo } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-[#DFD9CE] bg-[#F2EFE9]/60">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 pb-20 sm:pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pb-10 border-b border-[#DFD9CE]">
          <div className="space-y-2">
            <p className="font-serif-display text-base font-semibold text-[#1A1D21]">
              {personalInfo.name}
            </p>
            <p className="text-sm text-[#4B525A] leading-relaxed">
              Web applications and practical AI/IoT projects. Based in Greater Noida, India.
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold tracking-wide text-[#4B525A]">Pages</p>
            <ul className="space-y-1.5 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About' },
                { to: '/skills', label: 'Skills' },
                { to: '/projects', label: 'Projects' },
                { to: '/certifications', label: 'Certifications' },
                { to: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className="text-[#1A1D21] hover:text-[#134E4A] underline-offset-4 hover:underline transition-colors"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold tracking-wide text-[#4B525A]">Connect</p>
            <ul className="space-y-1.5 text-sm">
              <li>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-[#1A1D21] hover:text-[#134E4A] underline-offset-4 hover:underline transition-colors break-all"
                >
                  {personalInfo.email}
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.phoneHref}
                  className="text-[#1A1D21] hover:text-[#134E4A] underline-offset-4 hover:underline transition-colors tabular-nums"
                >
                  {personalInfo.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1A1D21] hover:text-[#134E4A] underline-offset-4 hover:underline transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1A1D21] hover:text-[#134E4A] underline-offset-4 hover:underline transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.resumeUrl}
                  download="Nidhi_Kumari_Resume.pdf"
                  className="text-[#134E4A] font-medium underline underline-offset-4 hover:text-[#0D3B38] transition-colors"
                >
                  Download Resume (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pr-20 sm:pr-28 text-sm text-[#4B525A]">
          <p>© 2026 Nidhi Kumari</p>
          <a
            href="#main-content"
            className="text-[#4B525A] hover:text-[#134E4A] underline-offset-4 hover:underline transition-colors w-fit"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
};
