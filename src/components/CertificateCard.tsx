import React from 'react';
import { CertificateItem } from '../types';
import { CertificateArt } from './CertificateArt';

interface CertificateCardProps {
  certificate: CertificateItem;
  onView: (cert: CertificateItem) => void;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({ certificate, onView }) => {
  return (
    <article className="flex flex-col h-full bg-[#FFFFFF] rounded-lg border border-[#DFD9CE] overflow-hidden transition-colors hover:border-[#BDB5A6]">
      <button
        type="button"
        onClick={() => onView(certificate)}
        aria-label={`View ${certificate.title} certificate`}
        className="block w-full p-3 pb-0 text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#134E4A]"
      >
        <div className="overflow-hidden rounded-md transition-opacity group-hover:opacity-95">
          <CertificateArt certificate={certificate} />
        </div>
      </button>

      <div className="flex-1 flex flex-col justify-between p-5 space-y-4">
        <div className="space-y-2">
          <p className="text-xs text-[#4B525A]">
            {certificate.category} · {certificate.date}
          </p>
          <h2 className="font-serif-display text-xl font-medium text-[#1A1D21] leading-snug">
            {certificate.title}
          </h2>
          <p className="text-sm font-medium text-[#134E4A]">{certificate.issuer}</p>
          <p className="text-sm text-[#4B525A] leading-relaxed">{certificate.description}</p>
        </div>

        <div className="pt-3 border-t border-[#DFD9CE]">
          <button
            type="button"
            onClick={() => onView(certificate)}
            className="text-sm font-medium text-[#134E4A] hover:text-[#0D3B38] underline underline-offset-4 cursor-pointer"
          >
            View certificate
          </button>
        </div>
      </div>
    </article>
  );
};
