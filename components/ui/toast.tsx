"use client";

import * as React from "react";

interface ToastProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
}

export function Toast({ open, onClose, title, description }: ToastProps) {
  if (!open) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-3"
      role="alert"
      aria-live="polite"
    >
      <div className="flex items-start gap-3 bg-white border border-rosa-200 text-rosa-900 shadow-xl rounded-2xl p-4 animate-in slide-in-from-bottom-2 duration-300 min-w-[300px]">
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-rosa-100 flex items-center justify-center text-rosa-600">
          ✓
        </div>
        <div>
          <h3 className="font-semibold text-sm">{title}</h3>
          {description && <p className="text-xs text-rosa-600 mt-1">{description}</p>}
        </div>
        <button
          onClick={onClose}
          className="absolute top-2 right-2 p-1 text-rosa-400 hover:text-rosa-600"
          aria-label="Fechar"
        >
          ✕
        </button>
      </div>
    </div>
  );
}