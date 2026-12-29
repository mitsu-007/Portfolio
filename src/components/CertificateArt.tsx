import React, { useState } from 'react';
import { Award } from 'lucide-react';
import { CertificateItem } from '../types';

interface CertificateArtProps {
  certificate: CertificateItem;
  className?: string;
}

export const CertificateArt: React.FC<CertificateArtProps> = ({ certificate, className = '' }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative w-full aspect-[1.414/1] bg-[#F2EFE9] rounded-lg overflow-hidden border border-[#DFD9CE] flex items-center justify-center ${className}`}
    >
      {!failed ? (
        <img
          src={certificate.image}
          alt={`${certificate.title} certificate issued by ${certificate.issuer}`}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-contain bg-white"
        />
      ) : (
        <div className="p-6 text-center space-y-2">
          <Award className="w-6 h-6 text-[#134E4A] mx-auto" />
          <p className="font-serif-display text-base font-medium text-[#1A1D21]">
            {certificate.title}
          </p>
          <p className="text-xs text-[#4B525A]">{certificate.issuer}</p>
        </div>
      )}
    </div>
  );
};
