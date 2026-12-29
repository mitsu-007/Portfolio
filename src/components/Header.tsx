import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/skills', label: 'Skills' },
  { path: '/projects', label: 'Projects' },
  { path: '/certifications', label: 'Certifications' },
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
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F4]/95 backdrop-blur-xs border-b border-[#DFD9CE]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line wordmark */}
        <NavLink
          to="/"
          className="font-serif-display text-lg font-semibold tracking-tight text-[#1A1D21] hover:text-[#134E4A] transition-colors whitespace-nowrap shrink-0"
        >
          Nidhi Kumari
        </NavLink>

        {/* Zone 2: Clean single-line text navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b ${
                  isActive
                    ? 'text-[#134E4A] border-[#134E4A]'
                    : 'text-[#4B525A] border-transparent hover:text-[#1A1D21]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-[#0D3B38] text-white'
                  : 'bg-[#134E4A] text-white hover:bg-[#0D3B38]'
              }`
            }
          >
            Contact
          </NavLink>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-md text-[#1A1D21] hover:bg-[#F2EFE9] transition-colors"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {isOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="md:hidden border-t border-[#DFD9CE] bg-[#FAF8F4] px-5 py-4"
        >
          <div className="flex flex-col gap-1">
            {[...navItems, { path: '/contact', label: 'Contact' }].map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E8F1EF] text-[#134E4A]'
                      : 'text-[#1A1D21] hover:bg-[#F2EFE9]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-[#DFD9CE] flex flex-wrap gap-x-5 gap-y-2 px-3 text-sm">
            <a
              href={personalInfo.resumeUrl}
              download="Nidhi_Kumari_Resume.pdf"
              className="font-medium text-[#134E4A] underline underline-offset-4"
            >
              Download Resume
            </a>
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4B525A] hover:text-[#1A1D21]"
            >
              GitHub
            </a>
            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4B525A] hover:text-[#1A1D21]"
            >
              LinkedIn
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
