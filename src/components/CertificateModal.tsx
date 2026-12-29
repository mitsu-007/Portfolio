import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { CertificateItem } from '../types';
import { CertificateArt } from './CertificateArt';
import { X, ExternalLink } from 'lucide-react';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!certificate) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1A1D21]/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Dialog panel */}
      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] flex flex-col bg-[#FFFFFF] text-[#1A1D21] rounded-xl border border-[#DFD9CE] shadow-2xl overflow-hidden">
        {/* Sticky header */}
        <div className="shrink-0 flex items-start justify-between gap-4 px-6 py-5 border-b border-[#DFD9CE] bg-[#FAF8F4]">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#134E4A]">
              {certificate.issuer} · {certificate.date}
            </p>
            <h2
              id="certificate-modal-title"
              className="font-serif-display text-xl sm:text-2xl font-medium text-[#1A1D21] leading-tight mt-0.5"
            >
              {certificate.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate viewer"
            className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#DFD9CE] bg-white text-[#1A1D21] hover:bg-[#F2EFE9] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 min-h-0 overflow-y-auto px-6 py-6 space-y-6">
          <div className="max-w-2xl mx-auto">
            <CertificateArt certificate={certificate} />
          </div>

          <div className="space-y-2">
            <h3 className="font-serif-display text-lg font-medium text-[#1A1D21]">Overview</h3>
            <p className="text-sm sm:text-base text-[#4B525A] leading-relaxed">
              {certificate.description}
            </p>
          </div>

          {certificate.topics.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-serif-display text-lg font-medium text-[#1A1D21]">Topics covered</h3>
              <ul className="space-y-1.5 list-disc list-inside text-sm text-[#4B525A] leading-relaxed">
                {certificate.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-4 border-t border-[#DFD9CE] flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#4B525A]">
            <span>Recipient: <strong className="font-medium text-[#1A1D21]">{certificate.recipient}</strong></span>
            <span>Area: <strong className="font-medium text-[#1A1D21]">{certificate.category}</strong></span>
            <span>Issued: <strong className="font-medium text-[#1A1D21]">{certificate.date}</strong></span>
          </div>
        </div>

        {/* Sticky footer */}
        <div className="shrink-0 flex flex-wrap items-center justify-end gap-3 px-6 py-4 border-t border-[#DFD9CE] bg-[#FAF8F4]">
          {certificate.verificationUrl && (
            <a
              href={certificate.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium border border-[#DFD9CE] bg-white text-[#1A1D21] hover:bg-[#F2EFE9] transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-4 h-4" />
              View original image
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-md text-sm font-medium bg-[#134E4A] text-white hover:bg-[#0D3B38] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
