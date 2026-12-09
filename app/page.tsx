import Link from "next/link";
import { ArrowRight, Star, Phone } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { createBrowserClient } from "@/lib/supabase/browser";
import { cookies } from "next/headers";

const depoimentos = [
  {
    nome: "Ana Paula",
    evento: "Aniversário da Helena",
    texto: "O bolo ficou lindíssimo e delicioso! Todos os convidados elogiaram.",
    estrelas: 5,
  },
  {
    nome: "Carlos M.",
    evento: "Casamento",
    texto: "Atendimento impecável, entrega no prazo e o bolo de casamento estava maravilhoso.",
    estrelas: 5,
  },
  {
    nome: "Fernanda L.",
    evento: "Chá de Bebê",
    texto: "Doces finos maravilhosos e bolo personalizado exatamente como imaginei.",
    estrelas: 5,
  },
];

const FALLBACK_PRODUTOS = [
  {
    id: "fb-1",
    nome: "Bolo de Chocolate com Frutas Vermelhas",
    preco: 180.00,
    porcao: "serve 20 pessoas",
    imagem: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
    badge: "Mais pedido",
  },
  {
    id: "fb-2",
    nome: "Bolo de Baunilha com Morango",
    preco: 160.00,
    porcao: "serve 15 pessoas",
    imagem: "https://images.unsplash.com/photo-1515487776677-a1c667e6ef3c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "fb-3",
    nome: "Caixa de Doces Finos (20 un.)",
    preco: 120.00,
    porcao: "20 unidades",
    imagem: "https://images.unsplash.com/photo-1563835260-e87ec2cb784c?auto=format&fit=crop&w=600&q=80",
  },
];

export default async function Home() {
  const cookieStore = cookies();
  const supabase = createBrowserClient();

  let produtos: any[] = [];
  let useFallback = false;

  try {
    const { data, error } = await supabase
      .from("products")
      .select(`
        *,
        product_images (url, is_cover)
      `)
      .eq("is_active", true)
      .order("display_order", { ascending: true })
      .limit(3);

    if (error) throw error;
    produtos = data || [];
  } catch {
    useFallback = true;
  }

  if (useFallback || produtos.length === 0) {
    produtos = FALLBACK_PRODUTOS.map((p) => ({
      ...p,
      product_images: [{ url: p.imagem, is_cover: true }],
    }));
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero — demonstra o mecanismo: ver cardápio ou falar pelo WhatsApp */}
      <section className="relative overflow-hidden py-24 px-6">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-t from-rosa-50/40 via-white to-transparent" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="mb-8 px-4 py-1.5 rounded-full bg-rosa-100 text-rosa-700 text-xs font-bold uppercase tracking-widest border border-rosa-200 inline-block">
            Novo cardápio sazonal
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-rosa-900 mb-8 leading-[1.1] text-balance">
            Bolos feitos com<span className="block text-rosa-500 italic font-great-vibes"> carinho</span>
          </h1>
          <p className="text-lg md:text-xl text-rosa-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Encomende seu bolo personalizado para qualquer ocasião. Aniversários, casamentos, bodas e muito mais.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/catalogo">
              <Button variant="rosa" size="lg" className="w-full sm:w-auto">
                Ver Cardápio <ArrowRight size={20} />
              </Button>
            </Link>
            <a
              href="https://wa.me/5511994246819"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button variant="outline" size="lg">
                <Phone size={20} className="mr-2" />
                WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Mais Pedidos — demonstra o produto real */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-16">
            <div>
              <h2 className="font-display text-3xl font-bold text-rosa-900 mb-2">Mais Pedidos</h2>
              <p className="text-rosa-600">Nossos bolos e doces mais queridos pelos clientes.</p>
            </div>
            <Link href="/catalogo" className="text-sm font-medium text-rosa-600 hover:text-rosa-900 transition-colors">
              Ver todos →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {produtos.map((produto: any) => (
              <Link
                key={produto.id}
                href={`/produto/${produto.id}`}
                className="block"
              >
                <div className="rounded-[2rem] border border-rosa-100 bg-white overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300">
                  <div className="aspect-[4/5] relative bg-rosa-50 overflow-hidden">
                    <img
                      src={
                        produto.product_images?.find((img: any) => img.is_cover)?.url ||
                        produto.product_images?.[0]?.url ||
                        ""
                      }
                      alt={produto.name}
                      className="w-full h-full object-cover"
                    />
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
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos — prova social */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl font-bold text-rosa-900 mb-3">
              O que nossos clientes dizem
            </h2>
            <p className="text-rosa-600">Histórias de quem já provou nosso carinho.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {depoimentos.map((dep, i) => (
              <div key={i} className="p-8 rounded-[2rem] border border-rosa-100 bg-rosa-50 shadow-sm">
                <div className="flex items-center gap-1 text-rosa-500 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={18} fill={star <= dep.estrelas ? "currentColor" : "none"} />
                  ))}
                </div>
                <p className="text-rosa-700 leading-relaxed mb-6 italic text-sm">
                  "{dep.texto}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-rosa-200 flex items-center justify-center text-rosa-600 text-[10px] font-bold">
                    {dep.nome.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-rosa-900 text-sm">{dep.nome}</p>
                    <p className="text-[10px] text-rosa-500 uppercase tracking-widest">{dep.evento}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA WhatsApp — ação primária */}
      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto rounded-[2rem] bg-rosa-200 p-10 md:p-16 text-center shadow-medium relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="w-64 h-64 bg-white/40 rounded-full blur-3xl -top-20 -left-20" />
            <div className="w-64 h-64 bg-white/40 rounded-full blur-3xl -bottom-20 -right-20" />
          </div>
          <div className="relative z-10">
            <h2 className="font-display text-3xl font-bold text-rosa-900 mb-3">
              Quer fazer um orçamento?
            </h2>
            <p className="text-rosa-600 mb-8 max-w-sm mx-auto leading-relaxed">
              Mande uma mensagem pelo WhatsApp e nossa confeiteira responde em até 1 dia útil.
            </p>
            <a
              href="https://wa.me/5511994246819"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Button variant="rosa" size="lg" className="w-full md:w-auto">
                <Phone size={20} className="mr-2" />
                Enviar Mensagem
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}