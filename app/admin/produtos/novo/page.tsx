"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import { ArrowLeft, Plus, Trash2, Image, FileImage } from "lucide-react";

type OptionType = "single" | "multiple";

type ProductOptionValue = {
  id: string;
  label: string;
  price_adjustment: number;
};

type ProductOption = {
  id: string;
  name: string;
  type: OptionType;
  required: boolean;
  values: ProductOptionValue[];
};

type FormData = {
  name: string;
  description: string;
  category: string;
  base_price: string;
  serving_size: string;
  lead_time_days: string;
  is_active: boolean;
  images: { url: string; alt: string; is_cover: boolean }[];
  options: ProductOption[];
};

const CATEGORIAS = ["Bolos de Aniversário", "Doces Finos", "Sazonais"];

export default function AdminNovoProduto() {
  const router = useRouter();
  const [form, setForm] = useState<FormData>({
    name: "",
    description: "",
    category: CATEGORIAS[0],
    base_price: "",
    serving_size: "",
    lead_time_days: "7",
    is_active: true,
    images: [{ url: "", alt: "", is_cover: true }],
    options: [],
  });

  const addOption = () => {
    setForm((prev) => ({
      ...prev,
      options: [
        ...prev.options,
        {
          id: crypto.randomUUID(),
          name: "",
          type: "single",
          required: true,
          values: [{ id: crypto.randomUUID(), label: "", price_adjustment: 0 }],
        },
      ],
    }));
  };

  const removeOption = (index: number) => {
    setForm((prev) => ({
      ...prev,
      options: prev.options.filter((_, i) => i !== index),
    }));
  };

  const addValue = (optionIndex: number) => {
    setForm((prev) => {
      const options = [...prev.options];
      options[optionIndex].values.push({
        id: crypto.randomUUID(),
        label: "",
        price_adjustment: 0,
      });
      return { ...prev, options };
    });
  };

  const removeValue = (optionIndex: number, valueIndex: number) => {
    setForm((prev) => {
      const options = [...prev.options];
      options[optionIndex].values = options[optionIndex].values.filter(
        (_, i) => i !== valueIndex
      );
      return { ...prev, options };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui conectar com Supabase
    alert("Produto cadastrado! (Conectar ao Supabase)");
    router.push("/admin/produtos");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <Link href="/admin/produtos">
          <Button variant="outline" className="flex items-center gap-2">
            <ArrowLeft size={18} />
            Voltar
          </Button>
        </Link>
        <div>
          <h1 className="font-display text-3xl font-bold text-rosa-900">Novo Produto</h1>
          <p className="text-rosa-600">Cadastre um bolo ou doce no cardápio.</p>
        </div>
      </div>

      <Card className="bg-white border border-rosa-100 shadow-soft">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-rosa-900">Dados do Produto</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-rosa-800">Nome do produto *</label>
              <Input
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="Ex: Bolo de Chocolate"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-rosa-800">Categoria</label>
              <select
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className="w-full rounded-2xl border border-rosa-200 bg-white px-4 py-3 text-sm focus:ring-2 focus:ring-rosa-400 focus:outline-none"
              >
                {CATEGORIAS.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-rosa-800">Preço base (R$) *</label>
              <Input
                type="number"
                step="0.01"
                value={form.base_price}
                onChange={(e) => setForm((p) => ({ ...p, base_price: e.target.value }))}
                placeholder="180,00"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-rosa-800">Porção</label>
              <Input
                value={form.serving_size}
                onChange={(e) => setForm((p) => ({ ...p, serving_size: e.target.value }))}
                placeholder="Ex: serve 20 pessoas"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-rosa-800">Prazo (dias úteis)</label>
              <Input
                type="number"
                value={form.lead_time_days}
                onChange={(e) => setForm((p) => ({ ...p, lead_time_days: e.target.value }))}
                placeholder="7"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-rosa-800">Ativo?</label>
              <select
                value={form.is_active ? "true" : "false"}
                onChange={(e) => setForm((p) => ({ ...p, is_active: e.target.value === "true" }))}
                className="w-full rounded-2xl border border-rosa-200 bg-white px-4 py-3 text-sm focus:ring-2 focus:ring-rosa-400 focus:outline-none"
              >
                <option value="true">Sim</option>
                <option value="false">Não</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-rosa-800">Descrição</label>
            <Textarea
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              rows={4}
              placeholder="Descreva o produto..."
            />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white border border-rosa-100 shadow-soft">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-rosa-900">Opções de Personalização</CardTitle>
          <p className="text-xs text-rosa-600 mt-1">Tamanho, recheio, cobertura, etc.</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {form.options.map((option, oIdx) => (
            <div key={option.id} className="border border-rosa-100 rounded-2xl p-4 bg-white">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <label className="font-medium text-rosa-800">Nome da opção</label>
                  <span className="text-xs text-rosa-500">#{oIdx + 1}</span>
                </div>
                <button
                  onClick={() => removeOption(oIdx)}
                  className="p-1 text-rosa-500 hover:text-rosa-700"
                  title="Remover opção"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="grid md:grid-cols-2 gap-4 mb-3">
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-rosa-600">Nome</label>
                  <Input
                    value={option.name}
                    onChange={(e) =>
                      setForm((p) => {
                        const opts = [...p.options];
                        opts[oIdx].name = e.target.value;
                        return { ...p, options: opts };
                      })
                    }
                    placeholder="Ex: Tamanho"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-rosa-600">Tipo</label>
                  <select
                    value={option.type}
                    onChange={(e) =>
                      setForm((p) => {
                        const opts = [...p.options];
                        opts[oIdx].type = e.target.value as "single" | "multiple";
                        return { ...p, options: opts };
                      })
                    }
                    className="rounded-xl border border-rosa-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-rosa-400 focus:outline-none"
                  >
                    <option value="single">Única (rádio)</option>
                    <option value="multiple">Múltipla (checkbox)</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-medium text-rosa-600">Valores</label>
                {option.values.map((value, vIdx) => (
                  <div
                    key={value.id}
                    className="flex gap-2 items-center"
                  >
                    <Input
                      value={value.label}
                      onChange={(e) =>
                        setForm((p) => {
                          const opts = [...p.options];
                          opts[oIdx].values[vIdx].label = e.target.value;
                          return { ...p, options: opts };
                        })
                      }
                      placeholder="Ex: 1kg"
                    />
                    <Input
                      type="number"
                      step="0.01"
                      value={value.price_adjustment.toString()}
                      onChange={(e) =>
                        setForm((p) => {
                          const opts = [...p.options];
                          opts[oIdx].values[vIdx].price_adjustment = Number(e.target.value) || 0;
                          return { ...p, options: opts };
                        })
                      }
                      className="w-24"
                      placeholder="+0,00"
                    />
                    <button
                      onClick={() => removeValue(oIdx, vIdx)}
                      className="p-1 text-rosa-500 hover:text-rosa-700"
                      disabled={option.values.length === 1}
                      title="Remover valor"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => addValue(oIdx)}
                  className="flex items-center gap-1 text-xs text-rosa-600 hover:text-rosa-800"
                >
                  <Plus size={14} /> Adicionar valor
                </button>
              </div>
            </div>
          ))}
          <button
            onClick={addOption}
            className="w-full py-3 border border-rosa-200 rounded-2xl text-sm font-medium text-rosa-600 hover:bg-rosa-50 transition-colors flex items-center justify-center gap-2"
          >
            <Plus size={18} />
            Adicionar opção de personalização
          </button>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3 pt-4">
        <Link href="/admin/produtos">
          <Button variant="outline">Cancelar</Button>
        </Link>
        <Button variant="rosa" onClick={handleSubmit} className="w-auto">
          Salvar Produto
        </Button>
      </div>
    </div>
  );
}