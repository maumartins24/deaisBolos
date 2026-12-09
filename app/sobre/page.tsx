import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Phone, Cake, Heart, Utensils } from "lucide-react";

export default function Sobre() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-display text-4xl font-bold text-rosa-900 mb-4">Sobre a Confeiteira</h1>
            <p className="text-rosa-600 text-lg">Cada detalhe feito com muito carinho para sua celebração.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
              <div className="p-8 rounded-[2rem] border border-rosa-100 bg-rosa-50 shadow-sm">
                <h2 className="font-display text-xl font-bold text-rosa-900 mb-3">Nossa história</h2>
                <p className="text-rosa-600 leading-relaxed">
                  Tudo começou na cozinha de casa, fazendo bolos para família e amigos. Com o tempo, o carinho e o sabor
                  conquistaram mais pessoas, e hoje transformamos essa paixão em encomendas personalizadas para todos os tipos
                  de ocasião.
                </p>
              </div>
              <div className="p-8 rounded-[2rem] border border-rosa-100 bg-white shadow-soft">
                <h2 className="font-display text-xl font-bold text-rosa-900 mb-3">O que fazemos</h2>
                <ul className="space-y-4 text-rosa-600">
                  <li className="flex items-center gap-3">
                    <Cake size={18} className="text-rosa-500" /> Bolos personalizados de aniversário
                  </li>
                  <li className="flex items-center gap-3">
                    <Heart size={18} className="text-rosa-500" /> Doces finos para festas
                  </li>
                  <li className="flex items-center gap-3">
                    <Utensils size={18} className="text-rosa-500" /> Encomendas sazonais
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone size={18} className="text-rosa-500" /> Orçamento pelo WhatsApp
                  </li>
                </ul>
              </div>
            </div>

            <div className="hidden md:block">
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden bg-rosa-100 border border-rosa-200">
                <img
                  src="https://images.unsplash.com/photo-1558962198-db9bb8e8e0a6?auto=format&fit=crop&w=800&q=80"
                  alt="Confeiteira trabalhando"
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
            </div>
          </div>

          <div className="mt-16 rounded-[2rem] bg-rosa-200 p-10 md:p-16 text-center shadow-medium">
            <h2 className="font-display text-2xl font-bold text-rosa-900 mb-3">Pronto para encomendar?</h2>
            <p className="text-rosa-600 mb-6">Mande uma mensagem e vamos preparar seu bolo dos sonhos.</p>
            <a href="https://wa.me/5511994246819" target="_blank" rel="noopener noreferrer" className="inline-block">
              <Button variant="rosa" size="lg">
                <Phone size={20} className="mr-2" />
                Fale pelo WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}