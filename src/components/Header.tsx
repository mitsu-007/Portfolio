import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';
import { personalInfo, RESUME_URL } from '../data/portfolioData';

const navItems = [
  { path: '/about', label: 'About' },
  { path: '/projects', label: 'Projects' },
  { path: '/certifications', label: 'Certifications' },
  { path: '/contact', label: 'Contact' },
];

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFF7F2]/92 backdrop-blur-sm border-b border-[#F0DCCE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-[4.25rem] flex items-center justify-between gap-6">
        {/* Zone 1: Brand mark */}
        <NavLink
          to="/"
          aria-label="Nidhi Kumari — Home"
          className="text-xl font-extrabold tracking-tight text-[#181615] hover:opacity-80 transition-opacity whitespace-nowrap shrink-0"
        >
          NK<span className="text-[#C24D2B]">.</span>
        </NavLink>

        {/* Zone 2: Clean single-line navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                  isActive
                    ? 'text-[#C24D2B] border-[#C24D2B]'
                    : 'text-[#594E48] border-transparent hover:text-[#181615]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Resume download button */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-[#181615] text-white hover:bg-[#C24D2B] transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            Resume
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-xl text-[#181615] hover:bg-[#FCEFE6] transition-colors"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {isOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="md:hidden border-t border-[#F0DCCE] bg-[#FFF7F2] px-5 py-4"
        >
          <div className="flex flex-col gap-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#FDE7DC] text-[#C24D2B]'
                    : 'text-[#181615] hover:bg-[#FCEFE6]'
                }`
              }
            >
              Home
            </NavLink>
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#FDE7DC] text-[#C24D2B]'
                      : 'text-[#181615] hover:bg-[#FCEFE6]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-[#F0DCCE] flex flex-wrap items-center gap-x-5 gap-y-2 px-3.5 text-sm">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#C24D2B] underline underline-offset-4"
            >
              <Download className="w-3.5 h-3.5" />
              Download Resume
            </a>
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#594E48] hover:text-[#181615]"
            >
              GitHub
            </a>
            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#594E48] hover:text-[#181615]"
            >
              LinkedIn
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
