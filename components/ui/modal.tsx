"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export function Modal({ open, onOpenChange, children }: ModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={() => onOpenChange(false)}
      />
      <div className="relative bg-white rounded-3xl p-6 shadow-xl border border-rosa-100 max-w-lg w-full mx-4 animate-in fade-in zoom-in duration-200">
        <button
          onClick={() => onOpenChange(false)}
          className="absolute top-4 right-4 p-2 rounded-xl hover:bg-rosa-100 text-rosa-600 transition-colors"
          aria-label="Fechar"
        >
          <X size={20} />
        </button>
        {children}
      </div>
    </div>
  );
}