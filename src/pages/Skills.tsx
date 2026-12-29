import React, { useState } from 'react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { skillGroups } from '../data/portfolioData';

type FilterId = 'all' | 'languages' | 'web' | 'tools' | 'core' | 'working-style';

const filterOptions: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web Development' },
  { id: 'tools', label: 'Tools & Platforms' },
  { id: 'core', label: 'Core Concepts' },
  { id: 'working-style', label: 'Working Style' },
];

export const Skills: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const visibleGroups =
    activeFilter === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === activeFilter);

  return (
    <PageTransition>
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10">
        <SectionHeading
          kicker="Skills"
          title="Languages, Tools & Fundamentals"
          subtitle="A straightforward list of what I work with in coursework and projects — without inflated scores or progress bars."
        />

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap items-center gap-2"
        >
          {filterOptions.map((option) => {
            const isSelected = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(option.id)}
                className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-[#134E4A] text-white'
                    : 'bg-[#F2EFE9] text-[#1A1D21] hover:bg-[#E7E1D6]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Clean Grouped Lists */}
        <div className="divide-y divide-[#DFD9CE] border-y border-[#DFD9CE]">
          {visibleGroups.map((group) => (
            <section
              key={group.id}
              className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
            >
              <div className="md:col-span-4 space-y-1.5">
                <h2 className="font-serif-display text-xl sm:text-2xl font-medium text-[#1A1D21]">
                  {group.label}
                </h2>
                <p className="text-sm text-[#4B525A] leading-relaxed">{group.description}</p>
              </div>

              <div className="md:col-span-8">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-base text-[#1A1D21] pb-2 border-b border-[#EDE8DF]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};
