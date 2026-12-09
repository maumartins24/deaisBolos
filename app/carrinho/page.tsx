"use client";

import { useCartStore } from "@/store/cart";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { X, Trash2, Plus, Minus, ShoppingCart, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function Carrinho() {
  const items = useCartStore((state) => state.items);
  const subtotal = useCartStore((state) => state.subtotal());
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clear = useCartStore((state) => state.clear);

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <section className="py-20 px-6">
          <div className="max-w-xl mx-auto text-center">
            <ShoppingCart size={64} className="mx-auto mb-6 text-rosa-300" />
            <h2 className="font-display text-2xl font-bold text-rosa-900 mb-4">Seu orçamento está vazio</h2>
            <p className="text-rosa-600 mb-8">Adicione produtos do cardápio para começar seu orçamento.</p>
            <Link href="/catalogo">
              <Button variant="rosa" className="w-full md:w-auto">
                Ver Cardápio
              </Button>
            </Link>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <section className="py-8 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Itens */}
            <div className="flex-1">
              <h2 className="font-display text-2xl font-bold text-rosa-900 mb-6">Seu Orçamento</h2>
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.productId} className="flex flex-col lg:flex-row gap-4 items-start bg-white p-4 rounded-2xl border border-rosa-100 shadow-sm">
                    <div className="flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden bg-rosa-50">
                      {item.imageUrl && (
                        <img src={item.imageUrl} alt={item.productName} className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-rosa-900">{item.productName}</h3>
                      <p className="text-xs text-rosa-600 mt-1">{item.observations || "Sem observações"}</p>
                      <div className="mt-2 flex items-center gap-4">
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="p-2 text-rosa-600 hover:bg-rosa-50 rounded-lg"
                          aria-label="Diminuir quantidade"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="font-medium">{item.quantity}x</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="p-2 text-rosa-600 hover:bg-rosa-50 rounded-lg"
                          aria-label="Aumentar quantidade"
                        >
                          <Plus size={16} />
                        </button>
                        <button
                          onClick={() => removeItem(item.productId)}
                          className="text-rosa-500 hover:text-rosa-700"
                          aria-label="Remover item"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                    <div className="text-right lg:text-right">
                      <span className="font-bold text-rosa-900 block">
                        {formatPrice((item.basePrice * item.quantity))}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Resumo */}
            <div className="w-full lg:w-80">
              <div className="bg-rosa-50 p-6 rounded-3xl border border-rosa-100 shadow-sm sticky top-24">
                <div className="flex justify-between mb-2">
                  <span className="text-rosa-700">Subtotal</span>
                  <span className="font-bold text-rosa-900">{formatPrice(subtotal)}</span>
                </div>
                <p className="text-xs text-rosa-600 mt-4 mb-6">
                  Prazo médio de produção: 7 dias úteis
                </p>
                <Button
                  variant="rosa"
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    // navega para finalização
                    window.location.href = "/finalizacao";
                  }}
                >
                  Finalizar Orçamento
                </Button>
                <button
                  onClick={clear}
                  className="w-full mt-3 text-sm text-rosa-500 hover:text-rosa-700 underline"
                >
                  Limpar orçamento
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}