import React, { useState } from 'react';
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

interface SkillsSectionProps {
  id?: string;
  showHeader?: boolean;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({
  id,
  showHeader = false,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const visibleGroups =
    activeFilter === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === activeFilter);

  return (
    <section
      id={id}
      className={
        showHeader
          ? 'pt-14 border-t border-[#F0DCCE] space-y-8 scroll-mt-20'
          : 'space-y-8'
      }
    >
      {showHeader && (
        <div className="max-w-2xl space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C24D2B]">
            Skills
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#181615]">
            Languages, Tools &amp; Fundamentals
          </h2>
          <p className="text-sm sm:text-base text-[#594E48] leading-relaxed">
            A straightforward list of what I work with in coursework and projects — without inflated scores or progress bars.
          </p>
        </div>
      )}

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
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                isSelected
                  ? 'bg-[#181615] text-white'
                  : 'bg-[#FCEFE6] text-[#181615] border border-[#F0DCCE] hover:bg-[#FDE7DC]'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {/* Clean Grouped Lists */}
      <div className="divide-y divide-[#F0DCCE] border-y border-[#F0DCCE]">
        {visibleGroups.map((group) => (
          <div
            key={group.id}
            className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
          >
            <div className="md:col-span-4 space-y-1.5">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#181615]">
                {group.label}
              </h3>
              <p className="text-sm text-[#594E48] leading-relaxed">{group.description}</p>
            </div>

            <div className="md:col-span-8">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-base font-medium text-[#181615] pb-2.5 border-b border-[#F3E4DA]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
