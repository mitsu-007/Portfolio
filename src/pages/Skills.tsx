import React from 'react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { SkillsSection } from '../components/SkillsSection';

export const Skills: React.FC = () => {
  return (
    <PageTransition>
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10">
        <SectionHeading
          kicker="Skills"
          title="Languages, Tools & Fundamentals"
          subtitle="A straightforward list of what I work with in coursework and projects — without inflated scores or progress bars."
        />

        <SkillsSection />
      </div>
    </PageTransition>
  );
};
