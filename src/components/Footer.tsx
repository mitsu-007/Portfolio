import React from 'react';
import { NavLink } from 'react-router-dom';
import { personalInfo, RESUME_URL } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-[#F0DCCE] bg-[#FFEDE2]/65">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-20 sm:pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pb-10 border-b border-[#F0DCCE]">
          <div className="space-y-2">
            <p className="text-base font-bold tracking-tight text-[#181615]">
              {personalInfo.name}
            </p>
            <p className="text-sm text-[#594E48] leading-relaxed">
              Web applications and practical AI/IoT projects. Based in Greater Noida, India.
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold tracking-wide text-[#594E48]">Pages</p>
            <ul className="space-y-1.5 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About' },
                { to: '/projects', label: 'Projects' },
                { to: '/certifications', label: 'Certifications' },
                { to: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className="text-[#181615] hover:text-[#C24D2B] underline-offset-4 hover:underline transition-colors"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold tracking-wide text-[#594E48]">Connect</p>
            <ul className="space-y-1.5 text-sm">
              <li>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-[#181615] hover:text-[#C24D2B] underline-offset-4 hover:underline transition-colors break-all"
                >
                  {personalInfo.email}
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.phoneHref}
                  className="text-[#181615] hover:text-[#C24D2B] underline-offset-4 hover:underline transition-colors tabular-nums"
                >
                  {personalInfo.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#181615] hover:text-[#C24D2B] underline-offset-4 hover:underline transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#181615] hover:text-[#C24D2B] underline-offset-4 hover:underline transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C24D2B] font-semibold underline underline-offset-4 hover:text-[#A63D1F] transition-colors"
                >
                  Download Resume (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pr-20 sm:pr-28 text-sm text-[#594E48]">
          <p>© 2026 Nidhi Kumari</p>
          <a
            href="#main-content"
            className="text-[#594E48] hover:text-[#C24D2B] underline-offset-4 hover:underline transition-colors w-fit"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
};
