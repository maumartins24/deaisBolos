"use client";

import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/utils";
import { Plus, Minus, X, ShoppingCart } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { createBrowserClient } from "@/lib/supabase/browser";
import { useParams } from "next/navigation";

const FALLBACK_PRODUTO = {
  id: "fb-1",
  nome: "Bolo de Chocolate com Frutas Vermelhas",
  descricao:
    "Bolo molhado de chocolate com camadas de recheio de frutas vermelhas frescas e cobertura leve. Ideal para aniversários e celebrações especiais.",
  preco: 180.00,
  porcao: "serve 20 pessoas",
  prazo: 7,
  imagem: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
  imagens: [
    "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1543030617-a8e4e471424d?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1574778820244-0e7513c1e9f1?auto=format&fit=crop&w=800&q=80",
  ],
  opcoes: [
    {
      id: "tamanho",
      nome: "Tamanho",
      tipo: "single",
      valores: [
        { id: "1kg", label: "1kg (serve 10)", ajuste: 0 },
        { id: "2kg", label: "2kg (serve 20)", ajuste: 40 },
        { id: "3kg", label: "3kg (serve 30)", ajuste: 80 },
      ],
    },
    {
      id: "recheio",
      nome: "Recheio",
      tipo: "single",
      valores: [
        { id: "brigadeiro", label: "Brigadeiro tradicional", ajuste: 0 },
        { id: "frutas", label: "Frutas vermelhas frescas", ajuste: 25 },
        { id: "doce-leite", label: "Doce de leite", ajuste: 15 },
      ],
    },
    {
      id: "cobertura",
      nome: "Cobertura",
      tipo: "single",
      valores: [
        { id: "ganache", label: "Ganache de chocolate", ajuste: 0 },
        { id: "buttercream", label: "Buttercream de cream cheese", ajuste: 15 },
        { id: "chantilly", label: "Chantilly", ajuste: 10 },
      ],
    },
  ],
};

export default function Produto() {
  const params = useParams();
  const id = typeof params.id === "string" ? params.id : "";
  const supabase = createBrowserClient();

  const [produto, setProduto] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selecoes, setSelecoes] = useState<Record<string, string>>({});
  const [observacao, setObservacao] = useState("");
  const [quantidade, setQuantidade] = useState(1);
  const [adicionado, setAdicionado] = useState(false);

  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const fetchProduto = async () => {
      try {
        const { data, error } = await supabase
          .from("products")
          .select(`
            *,
            categories (name, slug),
            product_images (url, is_cover, alt_text, display_order),
            product_options (
              *,
              product_option_values (label, price_adjustment, display_order)
            )
          `)
          .eq("id", id)
          .eq("is_active", true)
          .single();

        if (error) throw error;
        setProduto(data);
      } catch {
        setProduto(FALLBACK_PRODUTO);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduto();
    }
  }, [id, supabase]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="font-display text-3xl font-bold text-rosa-900 mb-4">Carregando produto…</h1>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  const p = produto || FALLBACK_PRODUTO;

  const precoComOpcoes = () => {
    let total = Number(p.base_price || p.preco || 0);
    p.product_options?.forEach((op: any) => {
      const val = op.product_option_values?.find(
        (v: any) => v.id === selecoes[op.id]
      );
      if (val) total += Number(val.price_adjustment || 0);
    });
    return total;
  };

  const handleAdicionar = () => {
    addItem({
      productId: p.id,
      productName: p.name,
      basePrice: Number(p.base_price || p.preco || 0),
      quantity: quantidade,
      selectedOptions: {},
      optionPrices: {},
      observations: observacao,
      imageUrl:
        p.product_images?.[0]?.url || p.imagem || "",
    });
    setAdicionado(true);
    setTimeout(() => setAdicionado(false), 2000);
  };

  const capas = p.product_images?.filter((img: any) => img.is_cover) || [];
  const principalImage =
    capas[0]?.url ||
    p.product_images?.[0]?.url ||
    p.imagem ||
    "";

  const outrasImagens = p.product_images?.filter((img: any) => !img.is_cover) || [];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <section className="py-8 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Galeria */}
          <div className="space-y-4">
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden bg-rosa-50 border border-rosa-100 relative">
              {principalImage ? (
                <img
                  src={principalImage}
                  alt={p.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-rosa-100 flex items-center justify-center text-rosa-300 text-4xl">
                  🍰
                </div>
              )}
            </div>
            {outrasImagens.length > 0 && (
              <div className="grid grid-cols-3 gap-2">
                {outrasImagens.map((img: any, i: number) => (
                  <img
                    key={i}
                    src={img.url}
                    alt={p.name}
                    className="aspect-[4/5] rounded-xl object-cover cursor-pointer hover:border-rosa-500 border-2 border-transparent"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Detalhes */}
          <div className="space-y-8">
            <div className="flex items-baseline gap-2">
              <span className="text-rosa-600 text-sm font-medium uppercase tracking-widest">
                A partir de
              </span>
              <span className="font-display text-3xl font-bold text-rosa-900">
                {formatPrice(precoComOpcoes())}
              </span>
            </div>

            <h1 className="font-display text-3xl font-bold text-rosa-900">
              {p.name}
            </h1>
            <p className="text-rosa-700 leading-relaxed">
              {p.description || ""}
            </p>

            <div className="flex items-center gap-4 text-sm text-rosa-600">
              <span className="font-medium">📦 {p.serving_size || ""}</span>
              <span className="font-medium">
                ⏱️ Prazo: {p.lead_time_days || 7} dias úteis
              </span>
            </div>

            {/* Opções de personalização */}
            {p.product_options && p.product_options.length > 0 && (
              <div className="space-y-4">
                <h3 className="font-semibold text-rosa-900">Personalize seu bolo</h3>
                {p.product_options.map((opcao: any) => (
                  <div key={opcao.id} className="space-y-2">
                    <label className="font-medium text-rosa-800">
                      {opcao.name}
                    </label>
                    <div className="flex gap-2 flex-wrap">
                      {opcao.product_option_values.map((valor: any) => {
                        const selecionado = selecoes[opcao.id] === valor.id;
                        return (
                          <button
                            key={valor.id}
                            onClick={() =>
                              setSelecoes((prev) => ({
                                ...prev,
                                [opcao.id]: valor.id,
                              }))
                            }
                            className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200 ${
                              selecionado
                                ? "bg-rosa-500 text-white border-rosa-500"
                                : "bg-white text-rosa-700 border-rosa-200 hover:bg-rosa-50"
                            }`}
                          >
                            {valor.label}{
                              Number(valor.price_adjustment) > 0
                                ? ` (+${formatPrice(Number(valor.price_adjustment))})`
                                : ""
                            }
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Observações */}
            <div className="space-y-2">
              <label className="font-medium text-rosa-800">
                Observações / Personalização
              </label>
              <textarea
                className="w-full rounded-[2rem] border border-rosa-200 bg-white px-5 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa-400 focus-visible:border-rosa-500"
                rows={3}
                placeholder="Ex: Sem glace, apenas frutas frescas por cima..."
                value={observacao}
                onChange={(e) => setObservacao(e.target.value)}
              />
            </div>

            {/* Quantidade */}
            <div className="flex items-center gap-4">
              <label className="font-medium text-rosa-800">Quantidade</label>
              <div className="flex items-center gap-2 border border-rosa-200 rounded-[2rem] overflow-hidden">
                <button
                  onClick={() => setQuantidade((q) => Math.max(1, q - 1))}
                  className="p-2 bg-rosa-50 text-rosa-700 hover:bg-rosa-100 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="px-4 font-medium">{quantidade}</span>
                <button
                  onClick={() => setQuantidade((q) => q + 1)}
                  className="p-2 bg-rosa-50 text-rosa-700 hover:bg-rosa-100 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-rosa-100">
              <Button
                variant="rosa"
                size="lg"
                onClick={handleAdicionar}
                className="w-full flex items-center justify-center gap-2"
              >
                {adicionado ? (
                  <>
                    <X size={18} className="animate-spin" />
                    Adicionado ao orçamento
                  </>
                ) : (
                  <>
                    <ShoppingCart size={20} />
                    Adicionar ao Orçamento
                  </>
                )}
              </Button>
              <p className="text-[10px] text-rosa-600 text-center mt-3 uppercase tracking-widest">
                Você pode ajustar o carrinho antes de finalizar.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}