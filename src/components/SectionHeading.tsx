import React from 'react';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ kicker, title, subtitle }) => {
  return (
    <header className="max-w-2xl space-y-3 pb-8 border-b border-[#DFD9CE]">
      {kicker && (
        <p className="text-sm font-medium text-[#134E4A]">{kicker}</p>
      )}
      <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#1A1D21] leading-tight">
        {title}
      </h1>
      {subtitle && (
        <p className="text-base sm:text-lg text-[#4B525A] leading-relaxed">
          {subtitle}
        </p>
      )}
    </header>
  );
};
