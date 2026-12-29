import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';

interface ProfilePhotoProps {
  caption?: string;
  className?: string;
}

export const ProfilePhoto: React.FC<ProfilePhotoProps> = ({ caption, className = '' }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <figure className={`w-full max-w-[300px] sm:max-w-[320px] ${className}`}>
      <div className="aspect-[4/5] w-full overflow-hidden rounded-lg border border-[#DFD9CE] bg-[#F2EFE9]">
        {!imageError ? (
          <img
            src={personalInfo.portraitUrl}
            alt="Portrait of Nidhi Kumari"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-6 text-center">
            <span className="font-serif-display text-lg text-[#4B525A]">
              {personalInfo.name}
            </span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 text-sm text-[#4B525A] leading-snug">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
