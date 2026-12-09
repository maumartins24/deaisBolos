"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Trash2, List, Search } from "lucide-react";

type Category = {
  id: string;
  name: string;
  slug: string;
  display_order: number;
};

const INITIAL_CATEGORIES: Category[] = [
  { id: "1", name: "Bolos de Aniversário", slug: "bolos-aniversario", display_order: 1 },
  { id: "2", name: "Doces Finos", slug: "doces-finos", display_order: 2 },
  { id: "3", name: "Sazonais", slug: "sazonais", display_order: 3 },
];

export default function AdminCategorias() {
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [newName, setNewName] = useState("");
  const [newOrder, setNewOrder] = useState("");

  const handleAdd = () => {
    if (!newName.trim()) return;
    const cat: Category = {
      id: crypto.randomUUID(),
      name: newName.trim(),
      slug: newName.trim().toLowerCase().replace(/\s+/g, "-"),
      display_order: Number(newOrder) || 0,
    };
    setCategories((prev) => [...prev, cat]);
    setNewName("");
    setNewOrder("");
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Excluir esta categoria?")) {
      setCategories((prev) => prev.filter((c) => c.id !== id));
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-rosa-900">Categorias</h1>
          <p className="text-rosa-600">Organize seus produtos por categoria.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="bg-white border border-rosa-100 shadow-soft">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-rosa-900">Nova Categoria</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-rosa-800">Nome da categoria *</label>
              <Input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Ex: Bolos de Aniversário"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-rosa-800">Ordem de exibição</label>
              <Input
                type="number"
                value={newOrder}
                onChange={(e) => setNewOrder(e.target.value)}
                placeholder="0"
              />
            </div>
            <Button variant="rosa" onClick={handleAdd} className="w-full">
              <Plus size={18} />
              Adicionar Categoria
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white border border-rosa-100 shadow-soft">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-rosa-900">Categorias Existentes</CardTitle>
              <div className="relative w-full md:w-48">
                <Search size={16} className="absolute left-2 top-2 text-rosa-500" />
                <Input placeholder="Buscar..." className="pl-8" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-rosa-50">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex items-center justify-between px-4 py-3 hover:bg-rosa-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <List size={16} className="text-rosa-500" />
                    <div>
                      <p className="text-sm font-medium text-rosa-900">{cat.name}</p>
                      <p className="text-xs text-rosa-500">{cat.slug} • Ordem: {cat.display_order}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(cat.id)}
                    className="p-2 text-rosa-500 hover:text-rosa-700 hover:bg-rosa-50 rounded-xl"
                    title="Excluir"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
              {categories.length === 0 && (
                <div className="px-4 py-8 text-center text-rosa-600 text-sm">
                  Nenhuma categoria cadastrada
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}