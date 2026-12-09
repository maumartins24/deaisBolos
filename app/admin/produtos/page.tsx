"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  CircleHelp,
  RotateCcw,
} from "lucide-react";

type Product = {
  id: string;
  name: string;
  category: string;
  base_price: number;
  is_active: boolean;
  display_order: number;
};

// Dados mock temporários — substituir por Supabase
const INITIAL_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Bolo de Chocolate com Frutas Vermelhas",
    category: "Bolos de Aniversário",
    base_price: 180.00,
    is_active: true,
    display_order: 1,
  },
  {
    id: "2",
    name: "Bolo de Baunilha com Morango",
    category: "Bolos de Aniversário",
    base_price: 160.00,
    is_active: true,
    display_order: 2,
  },
  {
    id: "3",
    name: "Caixa de Doces Finos (20 un.)",
    category: "Doces Finos",
    base_price: 120.00,
    is_active: true,
    display_order: 1,
  },
];

export default function AdminProdutos() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: string) => {
    if (window.confirm("Tem certeza que deseja excluir este produto?")) {
      setDeletingId(id);
      setTimeout(() => {
        setProducts((prev) => prev.filter((p) => p.id !== id));
        setDeletingId(null);
      }, 300);
    }
  };

  const handleToggle = (id: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, is_active: !p.is_active } : p
      )
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-rosa-900">Produtos</h1>
          <p className="text-rosa-600">Gerencie seu catálogo de bolos e doces.</p>
        </div>
        <Link href="/admin/produtos/novo">
          <Button variant="rosa" className="flex items-center gap-2">
            <Plus size={18} />
            Novo Produto
          </Button>
        </Link>
      </div>

      <Card className="bg-white border border-rosa-100">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="relative w-full md:w-72">
              <Search size={18} className="absolute left-3 top-3 text-rosa-500" />
              <Input
                placeholder="Buscar produtos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setSearch("")}>
                <RotateCcw size={16} /> Limpar
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-rosa-100 text-sm font-semibold text-rosa-700">
                  <th className="pb-3">Produto</th>
                  <th className="pb-3">Categoria</th>
                  <th className="pb-3">Preço</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b border-rosa-50 hover:bg-rosa-50 transition-colors"
                  >
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-rosa-100 flex items-center justify-center text-rosa-600 text-xs font-bold">
                          {product.display_order}
                        </div>
                        <span className="font-medium text-rosa-900">{product.name}</span>
                      </div>
                    </td>
                    <td className="py-4 text-sm text-rosa-700">
                      <span className="bg-rosa-100 text-rosa-700 px-2 py-1 rounded-full text-xs">
                        {product.category}
                      </span>
                    </td>
                    <td className="py-4 text-sm font-medium text-rosa-900">
                      R$ {product.base_price.toFixed(2)}
                    </td>
                    <td className="py-4">
                      <button
                        onClick={() => handleToggle(product.id)}
                        className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                          product.is_active
                            ? "bg-green-100 text-green-700"
                            : "bg-rosa-100 text-rosa-700"
                        }`}
                      >
                        {product.is_active ? "Ativo" : "Inativo"}
                      </button>
                    </td>
                    <td className="py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/produtos/${product.id}`}
                          className="p-2 text-rosa-600 hover:bg-rosa-50 rounded-xl"
                          title="Editar"
                        >
                          <Edit size={18} />
                        </Link>
                        <button
                          onClick={() => handleDelete(product.id)}
                          disabled={deletingId === product.id}
                          className="p-2 text-rosa-500 hover:text-rosa-700 hover:bg-rosa-50 rounded-xl"
                          title="Excluir"
                        >
                          {deletingId === product.id ? (
                            <RotateCcw size={18} className="animate-spin" />
                          ) : (
                            <Trash2 size={18} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-rosa-600">
                      Nenhum produto encontrado
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}