import React from 'react';
import { NavLink } from 'react-router-dom';
import { Download, ExternalLink, Github } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { ProfilePhoto } from '../components/ProfilePhoto';
import { personalInfo, educationData, RESUME_URL } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <PageTransition>
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-16">
        <SectionHeading
          kicker="About"
          title="Background & Education"
          subtitle="A brief introduction to my studies, what I build, and where to find my resume."
        />

        <section className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          <div className="md:col-span-7 space-y-5 text-base text-[#594E48] leading-relaxed">
            <p className="text-[#181615] text-lg font-medium leading-relaxed">
              I’m Nidhi Kumari, a 3rd-year B.Tech student in Computer Science &amp; Data Science at
              GL Bajaj Institute of Technology and Management in Greater Noida.
            </p>
            <p>
              Most of my hands-on work sits at the intersection of responsive web development and
              applied AI/IoT prototypes. I like building projects where clear structure matters —
              whether that is handling customer, rider, and admin order states in SmartCart,
              evaluating skin-tone fairness gaps in Sama-Derma, or wiring camera capture to spoken
              feedback in Smart-AI-Glasses.
            </p>
            <p>
              I write code primarily in React, TypeScript, Python, C++, and Java, and I use Git,
              GitHub, Firebase, and FastAPI to take ideas from early coursework prototypes to
              working software.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold bg-[#181615] text-white hover:bg-[#C24D2B] transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
              <NavLink
                to="/#skills"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold border border-[#E6CBB9] bg-white text-[#181615] hover:bg-[#FCEFE6] transition-colors whitespace-nowrap"
              >
                Browse Skills
              </NavLink>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#594E48]">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium hover:text-[#C24D2B] underline-offset-4 hover:underline"
              >
                <Github className="w-4 h-4" />
                {personalInfo.githubDisplay}
              </a>
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium hover:text-[#C24D2B] underline-offset-4 hover:underline"
              >
                <ExternalLink className="w-4 h-4" />
                {personalInfo.linkedinDisplay}
              </a>
            </div>
          </div>

          <div className="md:col-span-5 flex justify-center md:justify-end">
            <ProfilePhoto size="about" />
          </div>
        </section>

        {/* Education Timeline */}
        <section className="pt-12 border-t border-[#F0DCCE] space-y-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#181615]">
            Education
          </h2>

          <ol className="divide-y divide-[#F0DCCE] border-y border-[#F0DCCE]">
            {educationData.map((edu) => (
              <li
                key={edu.institution}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8"
              >
                <div className="md:col-span-4">
                  <p className="text-sm font-semibold text-[#C24D2B] tabular-nums">{edu.period}</p>
                  <p className="text-sm text-[#594E48] mt-0.5">{edu.location}</p>
                </div>
                <div className="md:col-span-8 space-y-1">
                  <h3 className="text-xl font-bold tracking-tight text-[#181615]">
                    {edu.institution}
                  </h3>
                  <p className="text-sm font-semibold text-[#181615]">
                    {edu.degree} — {edu.field}
                  </p>
                  {edu.detail && (
                    <p className="text-sm text-[#594E48] leading-relaxed pt-1">{edu.detail}</p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </PageTransition>
  );
};
