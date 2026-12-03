import React from 'react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const ToastNotification: React.FC<ToastProps> = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounceIn">
      <div className="bg-[#182330] text-white px-5 py-3.5 rounded-none shadow-lg flex items-center gap-3 max-w-md border border-slate-700 border-l-4 border-l-emerald-400">
        <span className="w-2 h-2 rounded-none bg-emerald-400 flex-shrink-0" />
        <span className="text-xs font-heading font-semibold leading-normal">{message}</span>
        <button onClick={onClose} className="ml-2 text-slate-400 hover:text-white text-sm cursor-pointer">
          &times;
        </button>
      </div>
    </div>
  );
};
