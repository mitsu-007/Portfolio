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
      className={`relative w-full aspect-[1.414/1] bg-[#FCEFE6] rounded-xl overflow-hidden border border-[#F0DCCE] flex items-center justify-center ${className}`}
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
          <Award className="w-6 h-6 text-[#C24D2B] mx-auto" />
          <p className="text-base font-semibold text-[#181615]">
            {certificate.title}
          </p>
          <p className="text-xs text-[#594E48]">{certificate.issuer}</p>
        </div>
      )}
    </div>
  );
};
