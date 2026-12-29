import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';

interface ProfilePhotoProps {
  className?: string;
  size?: 'hero' | 'about';
}

export const ProfilePhoto: React.FC<ProfilePhotoProps> = ({
  className = '',
  size = 'hero',
}) => {
  const [imageError, setImageError] = useState(false);

  const sizeClasses =
    size === 'hero'
      ? 'w-[260px] sm:w-[310px] lg:w-[360px]'
      : 'w-[240px] sm:w-[280px] lg:w-[310px]';

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Soft peach/coral gradient blob behind the oval, slightly offset */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -bottom-4 sm:-right-6 sm:-bottom-5 w-[96%] h-[96%] rounded-[50%] bg-gradient-to-br from-[#FFD9C2] via-[#F6A987]/80 to-[#FFE9DA] blur-xl opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-3 -top-3 w-[72%] h-[72%] rounded-[50%] bg-[#FFE2CE]/75 blur-2xl"
      />

      {/* Unmistakable portrait oval — no rectangular card, border, or caption */}
      <div
        className={`relative z-10 ${sizeClasses} aspect-[4/5] rounded-[50%] overflow-hidden bg-[#FCE6D8] shadow-[0_24px_60px_-24px_rgba(194,77,43,0.35)]`}
      >
        {!imageError ? (
          <img
            src={personalInfo.portraitUrl}
            alt="Portrait of Nidhi Kumari"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-[50%_22%]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-6 text-center">
            <span className="text-lg font-semibold text-[#594E48]">
              {personalInfo.name}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
