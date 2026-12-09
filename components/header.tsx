"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Início" },
    { href: "/catalogo", label: "Cardápio" },
    { href: "/sobre", label: "Sobre" },
    { href: "/depoimentos", label: "Depoimentos" },
    { href: "/contato", label: "Contato" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-rosa-100">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-xl bg-rosa-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <span className="text-lg font-great-vibes text-rosa-700">🍰</span>
          </div>
          <span className="font-great-vibes text-2xl font-bold text-rosa-800 tracking-tight">Confeitaria</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-rosa-600 hover:text-rosa-900 transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
          <a href="https://wa.me/5511994246819" target="_blank" rel="noopener noreferrer" className="hidden md:block">
            <Button variant="rosa" size="sm" className="px-4 py-2 text-xs">
              <Phone size={14} className="mr-2" />
              WhatsApp
            </Button>
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button className="md:hidden p-2.5 text-rosa-600 hover:bg-rosa-50 rounded-xl transition-colors" onClick={() => setMenuOpen(true)} aria-label="Abrir menu">
            <Menu size={24} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-b border-rosa-100 p-6 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
          <nav className="space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block text-sm font-medium text-rosa-700 hover:text-rosa-900 py-2.5 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="pt-4 border-t border-rosa-100">
            <a href="https://wa.me/5511994246819" target="_blank" rel="noopener noreferrer" className="block w-full text-center py-4">
              <Button variant="rosa" className="w-full">
                <Phone size={16} className="mr-2" />
                Fale pelo WhatsApp
              </Button>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}