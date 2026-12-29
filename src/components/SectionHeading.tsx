import React from 'react';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ kicker, title, subtitle }) => {
  return (
    <header className="max-w-2xl space-y-3 pb-8 border-b border-[#F0DCCE]">
      {kicker && (
        <p className="text-sm font-semibold text-[#C24D2B]">{kicker}</p>
      )}
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#181615] leading-[1.12]">
        {title}
      </h1>
      {subtitle && (
        <p className="text-base sm:text-lg text-[#594E48] leading-relaxed">
          {subtitle}
        </p>
      )}
    </header>
  );
};
