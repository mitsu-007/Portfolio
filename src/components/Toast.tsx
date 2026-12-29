import React from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  type?: 'success' | 'error';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'success', onClose }) => {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-6 z-[900] max-w-sm flex items-center gap-3 px-4 py-3 rounded-xl bg-[#181615] text-[#FFF7F2] shadow-lg border border-[#3A322E]"
    >
      {type === 'success' ? (
        <CheckCircle2 className="w-4 h-4 text-[#F39C7B] shrink-0" />
      ) : (
        <AlertCircle className="w-4 h-4 text-rose-300 shrink-0" />
      )}
      <span className="text-sm">{message}</span>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="ml-1 p-1 rounded text-[#D8CFC9] hover:text-white transition-colors shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
