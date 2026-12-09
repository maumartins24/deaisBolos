import Link from "next/link";
import { Phone, MapPin, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-rosa-50 border-t border-rosa-100 mt-auto">
      <div className="px-6 py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-7 h-7 rounded-xl bg-rosa-200 flex items-center justify-center">
                <span className="text-lg font-great-vibes text-rosa-700">🍰</span>
              </div>
              <span className="font-great-vibes text-2xl font-bold text-rosa-800 tracking-tight">Confeitaria</span>
            </div>
            <p className="text-rosa-600 text-sm leading-relaxed max-w-xs">
              Bolos feitos com carinho para qualquer ocasião. Encomende pelo cardápio ou fale direto pelo WhatsApp.
            </p>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-semibold text-rosa-900 mb-4">Contato</h4>
            <ul className="space-y-3 text-sm text-rosa-600">
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-rosa-500" />
                <a href="https://wa.me/5511994246819" target="_blank" rel="noopener noreferrer" className="hover:text-rosa-900 transition-colors">
                  (11) 99424-6819
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-rosa-500" />
                <span>Rua das Flores, 123 - Centro</span>
              </li>
            </ul>
          </div>

          {/* Funcionamento */}
          <div>
            <h4 className="font-semibold text-rosa-900 mb-4">Funcionamento</h4>
            <ul className="space-y-2 text-sm text-rosa-600">
              <li className="flex items-center gap-3">
                <Clock size={16} className="text-rosa-500" />
                <span>Ter a Sex: 9h às 18h</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={16} className="text-rosa-500" />
                <span>Sábado: 9h às 14h</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={16} className="text-rosa-500" />
                <span>Domingo: fechado</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-rosa-100 text-center text-[10px] text-rosa-500 uppercase tracking-widest">
          © {new Date().getFullYear()} Confeitaria de Bolos. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}