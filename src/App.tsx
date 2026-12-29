import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import { Header } from './components/Header';
import { Footer } from './components/Footer';

import { Home } from './pages/Home';
import { About } from './pages/About';
import { Skills } from './pages/Skills';
import { Projects } from './pages/Projects';
import { Certifications } from './pages/Certifications';
import { Contact } from './pages/Contact';

const routeTitles: Record<string, string> = {
  '/': 'Nidhi Kumari — Portfolio',
  '/about': 'About — Nidhi Kumari',
  '/skills': 'Skills — Nidhi Kumari',
  '/projects': 'Projects — Nidhi Kumari',
  '/certifications': 'Certifications — Nidhi Kumari',
  '/contact': 'Contact — Nidhi Kumari',
};

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.title = routeTitles[pathname] || 'Nidhi Kumari — Portfolio';
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router>
      <RouteEffects />
      <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1A1D21] selection:bg-[#134E4A] selection:text-[#FAF8F4]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[1100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#134E4A] focus:text-white focus:text-sm focus:font-medium"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-1 w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/certifications" element={<Certifications />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
