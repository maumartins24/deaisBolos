"use client";

import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { Filter, ShoppingCart } from "lucide-react";
import { createBrowserClient } from "@/lib/supabase/browser";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const CATEGORIAS = [
  { slug: "todos", nome: "Todos" },
  { slug: "bolos-aniversario", nome: "Bolos de Aniversário" },
  { slug: "doces-finos", nome: "Doces Finos" },
  { slug: "sazonais", nome: "Sazonais" },
];

const FALLBACK_PRODUTOS = [
  {
    id: "fb-1",
    categoria: "bolos-aniversario",
    nome: "Bolo de Chocolate com Frutas Vermelhas",
    descricao: "Bolo molhado de chocolate com recheio de frutas vermelhas frescas",
    preco: 180.00,
    porcao: "serve 20 pessoas",
    imagem: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
    badge: "Mais pedido",
  },
  {
    id: "fb-2",
    categoria: "bolos-aniversario",
    nome: "Bolo de Baunilha com Morango",
    descricao: "Belo bolo de baunilha com camadas de morango fresco",
    preco: 160.00,
    porcao: "serve 15 pessoas",
    imagem: "https://images.unsplash.com/photo-1515487776677-a1c667e6ef3c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "fb-3",
    categoria: "doces-finos",
    nome: "Caixa de Doces Finos (20 un.)",
    descricao: "Sortido tradicional de doces finos para festas",
    preco: 120.00,
    porcao: "20 unidades",
    imagem: "https://images.unsplash.com/photo-1563835260-e87ec2cb784c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "fb-4",
    categoria: "sazonais",
    nome: "Bolo de Natal",
    descricao: "Bolo especial de Natal com frutas cristalizadas",
    preco: 200.00,
    porcao: "serve 20 pessoas",
    imagem: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    badge: "Sazonal",
  },
];

export default function Catalogo() {
  const [produtos, setProdutos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    const supabase = createBrowserClient();

    supabase
      .from("products")
      .select(`
        *,
        categories (name, slug),
        product_images (url, is_cover, alt_text)
      `)
      .eq("is_active", true)
      .order("display_order", { ascending: true })
      .then(({ data, error }) => {
        if (error || !data?.length) {
          setUseFallback(true);
          setProdutos(
            FALLBACK_PRODUTOS.map((p) => ({
              ...p,
              id: p.id,
              categories: {
                name: p.categoria,
                slug: p.categoria.toLowerCase().replace(/\s+/g, "-"),
              },
              product_images: [{ url: p.imagem, is_cover: true, alt_text: p.nome }],
            }))
          );
        } else {
          setProdutos(data);
        }
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="font-display text-4xl font-bold text-rosa-900 mb-3">Cardápio</h1>
            <p className="text-rosa-600 text-lg">Carregando produtos…</p>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  const displayProdutos = useFallback || produtos.length > 0 ? produtos : FALLBACK_PRODUTOS.map((p) => ({
    ...p,
    id: p.id,
    categories: { name: p.categoria, slug: p.categoria.toLowerCase().replace(/\s+/g, "-") },
    product_images: [{ url: p.imagem, is_cover: true, alt_text: p.nome }],
  }));

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center gap-8 mb-16">
            <div>
              <h1 className="font-display text-4xl font-bold text-rosa-900 mb-3">Cardápio</h1>
              <p className="text-rosa-600 text-lg">
                Escolha seu bolo ou doce favorito e personalize como quiser.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIAS.map((cat) => (
                <button
                  key={cat.slug}
                  className="px-5 py-2.5 rounded-full border border-rosa-200 text-sm font-medium text-rosa-700 hover:bg-rosa-50 hover:text-rosa-900 hover:border-rosa-300 transition-all duration-200"
                >
                  {cat.nome}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayProdutos.map((produto: any) => {
              const coverImage =
                produto.product_images?.find((img: any) => img.is_cover)?.url ||
                produto.product_images?.[0]?.url ||
                "";
              return (
                <motion.div
                  whileHover={{ y: -4 }}
                  key={produto.id}
                  className="group"
                >
                  <Link
                    href={`/produto/${produto.id}`}
                    className="block"
                  >
                    <div className="rounded-[2rem] border border-rosa-100 bg-white overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300">
                      <div className="aspect-[4/5] relative bg-rosa-50 overflow-hidden">
                        {coverImage ? (
                          <img
                            src={coverImage}
                            alt={produto.name}
                            className="w-full h-full object-cover transition-transform group-hover:scale-102 duration-300"
                          />
                        ) : (
                          <div className="w-full h-full bg-rosa-100 flex items-center justify-center">
                            <span className="text-rosa-300 text-4xl">🍰</span>
                          </div>
                        )}
                        {produto.badge && (
                          <div className="absolute top-4 left-4 bg-rosa-500 text-white px-3 py-1 rounded-xl text-[10px] font-bold tracking-wider uppercase shadow-soft">
                            {produto.badge}
                          </div>
                        )}
                      </div>
                      <div className="p-6">
                        <h3 className="font-display font-bold text-lg text-rosa-900 mb-2">
                          {produto.name}
                        </h3>
                        <p className="text-[10px] text-rosa-500 mb-4 uppercase tracking-wider">
                          {produto.serving_size || ""}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-rosa-900 text-lg">
                            {formatPrice(Number(produto.base_price || produto.preco || 0))}
                          </span>
                          <Button variant="rosa" size="sm" className="px-4 py-2">
                            <ShoppingCart size={14} className="mr-1.5" />
                            Adicionar
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}