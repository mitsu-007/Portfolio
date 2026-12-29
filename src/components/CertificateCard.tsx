import React from 'react';
import { CertificateItem } from '../types';
import { CertificateArt } from './CertificateArt';

interface CertificateCardProps {
  certificate: CertificateItem;
  onView: (cert: CertificateItem) => void;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({ certificate, onView }) => {
  return (
    <article className="flex flex-col h-full bg-[#FFFFFF] rounded-2xl border border-[#F0DCCE] overflow-hidden transition-colors hover:border-[#DFB89F]">
      <button
        type="button"
        onClick={() => onView(certificate)}
        aria-label={`View ${certificate.title} certificate`}
        className="block w-full p-3.5 pb-0 text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C24D2B]"
      >
        <div className="overflow-hidden rounded-xl transition-opacity group-hover:opacity-95">
          <CertificateArt certificate={certificate} />
        </div>
      </button>

      <div className="flex-1 flex flex-col justify-between p-5 space-y-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#594E48]">
            {certificate.category} · {certificate.date}
          </p>
          <h2 className="text-xl font-bold tracking-tight text-[#181615] leading-snug">
            {certificate.title}
          </h2>
          <p className="text-sm font-semibold text-[#C24D2B]">{certificate.issuer}</p>
          <p className="text-sm text-[#594E48] leading-relaxed">{certificate.description}</p>
        </div>

        <div className="pt-3 border-t border-[#F0DCCE]">
          <button
            type="button"
            onClick={() => onView(certificate)}
            className="text-sm font-semibold text-[#C24D2B] hover:text-[#A63D1F] underline underline-offset-4 cursor-pointer"
          >
            View certificate
          </button>
        </div>
      </div>
    </article>
  );
};
