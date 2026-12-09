import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ShoppingCart, Plus, Calendar, Users } from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    { title: "Total de Produtos", value: "12", icon: ShoppingCart, color: "rosa-500" },
    { title: "Categorias", value: "3", icon: Plus, color: "rosa-600" },
    { title: "Prazo Padrão", value: "7 dias", icon: Calendar, color: "rosa-700" },
    { title: "Admins", value: "1", icon: Users, color: "rosa-800" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-rosa-900">Dashboard</h1>
          <p className="text-rosa-600">Gerencie sua confeitaria em um só lugar.</p>
        </div>
        <Link href="/admin/produtos/novo">
          <Button variant="rosa" className="flex items-center gap-2">
            <Plus size={18} />
            Novo Produto
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="bg-white border border-rosa-100">
            <CardHeader className="flex flex-row items-center justify-between py-4">
              <CardTitle className="text-sm font-medium text-rosa-600">{stat.title}</CardTitle>
              <stat.icon size={24} className={`text-${stat.color}`} />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-rosa-900">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="bg-white border border-rosa-100">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-rosa-900">Ações Rápidas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/admin/produtos" className="flex items-center gap-3 p-3 rounded-xl hover:bg-rosa-50 transition-colors border border-transparent hover:border-rosa-200">
              <ShoppingCart size={18} className="text-rosa-600" />
              <span className="text-sm font-medium text-rosa-800">Ver todos os produtos</span>
            </Link>
            <Link href="/admin/produtos/novo" className="flex items-center gap-3 p-3 rounded-xl hover:bg-rosa-50 transition-colors border border-transparent hover:border-rosa-200">
              <Plus size={18} className="text-rosa-600" />
              <span className="text-sm font-medium text-rosa-800">Cadastrar novo produto</span>
            </Link>
            <Link href="/admin/categorias" className="flex items-center gap-3 p-3 rounded-xl hover:bg-rosa-50 transition-colors border border-transparent hover:border-rosa-200">
              <Plus size={18} className="text-rosa-600" />
              <span className="text-sm font-medium text-rosa-800">Gerenciar categorias</span>
            </Link>
            <Link href="/admin/configuracoes" className="flex items-center gap-3 p-3 rounded-xl hover:bg-rosa-50 transition-colors border border-transparent hover:border-rosa-200">
              <Calendar size={18} className="text-rosa-600" />
              <span className="text-sm font-medium text-rosa-800">Configurações gerais</span>
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-white border border-rosa-100">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-rosa-900">Resumo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-2xl bg-rosa-50 border border-rosa-100">
              <h3 className="font-bold text-rosa-900 text-sm">Próximos passos</h3>
              <ul className="text-xs text-rosa-600 mt-2 space-y-1 list-disc list-inside">
                <li>Cadastre seus produtos no painel</li>
                <li>Configure o número do WhatsApp</li>
                <li>Ajuste as cores do tema</li>
                <li>Publique o site na Vercel</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}