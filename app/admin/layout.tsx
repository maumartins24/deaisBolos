"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/auth";
import { Home, Plus, Users, Settings, LogOut, ShoppingCart, HelpCircle } from "lucide-react";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: Home },
  { href: "/admin/produtos", label: "Produtos", icon: ShoppingCart },
  { href: "/admin/categorias", label: "Categorias", icon: Plus },
  { href: "/admin/configuracoes", label: "Configurações", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-creme-100 text-rosa-900">
      <nav className="fixed left-0 top-0 h-full w-64 bg-white border-r border-rosa-100 shadow-soft z-40">
        <div className="p-6 border-b border-rosa-100">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="text-2xl font-great-vibes text-rosa-700">🍰</span>
            <span className="font-display font-bold text-xl text-rosa-800 tracking-tight">Admin</span>
          </Link>
        </div>

        <div className="p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-rosa-200 text-rosa-900 shadow-soft"
                    : "text-rosa-700 hover:bg-rosa-50 hover:text-rosa-900"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="absolute bottom-0 left-0 w-full p-6 border-t border-rosa-100">
          <button
            onClick={signOut}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-sm font-medium text-rosa-600 hover:bg-rosa-50 hover:text-rosa-900 transition-colors"
          >
            <LogOut size={18} />
            Sair
          </button>
        </div>
      </nav>

      <div className="ml-64">
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}