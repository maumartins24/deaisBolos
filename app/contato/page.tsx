import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, Clock } from "lucide-react";

export default function Contato() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-display text-3xl font-bold text-rosa-900 mb-3">Fale Conosco</h1>
            <p className="text-rosa-600">Tem dúvidas ou quer fazer um orçamento? Entre em contato.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Info de contato */}
            <div className="space-y-6">
              <div className="p-8 rounded-[2rem] border border-rosa-100 bg-white shadow-soft">
                <h2 className="font-display text-xl font-bold text-rosa-900 mb-4">Whatsapp</h2>
                <div className="flex items-start gap-4">
                  <Phone size={24} className="mt-1 text-rosa-500" />
                  <div>
                    <p className="font-medium text-rosa-900">Confeitaria de Bolos</p>
                    <a
                      href="https://wa.me/5511994246819"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-rosa-600 hover:text-rosa-900 font-medium"
                    >
                      (11) 99424-6819
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-[2rem] border border-rosa-100 bg-white shadow-soft">
                <h2 className="font-display text-xl font-bold text-rosa-900 mb-4">Endereço</h2>
                <div className="flex items-start gap-4">
                  <MapPin size={24} className="mt-1 text-rosa-500" />
                  <div className="text-rosa-700">
                    <p>Rua das Flores, 123</p>
                    <p className="font-medium">Centro - São Paulo/SP</p>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-[2rem] border border-rosa-100 bg-white shadow-soft">
                <h2 className="font-display text-xl font-bold text-rosa-900 mb-4">Funcionamento</h2>
                <ul className="space-y-2 text-rosa-700">
                  <li className="flex items-center gap-3">
                    <Clock size={16} className="text-rosa-500" />
                    <span>Ter a Sex: 9h às 18h</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Clock size={16} className="text-rosa-500" />
                    <span>Sábado: 9h às 14h</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Clock size={16} className="text-rosa-500" />
                    <span>Domingo: fechado</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Form de contato */}
            <div className="bg-rosa-50 p-8 rounded-[2rem] border border-rosa-100 shadow-sm">
              <h2 className="font-display text-xl font-bold text-rosa-900 mb-6">Envie uma mensagem</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-rosa-800 mb-1">Nome</label>
                  <input
                    type="text"
                    className="w-full rounded-[2rem] border border-rosa-200 bg-white px-5 py-3 text-sm shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa-400 focus-visible:border-rosa-500"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-rosa-800 mb-1">E-mail</label>
                  <input
                    type="email"
                    className="w-full rounded-[2rem] border border-rosa-200 bg-white px-5 py-3 text-sm shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa-400 focus-visible:border-rosa-500"
                    placeholder="seu@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-rosa-800 mb-1">Mensagem</label>
                  <textarea
                    className="w-full rounded-[2rem] border border-rosa-200 bg-white px-5 py-3 text-sm shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa-400 focus-visible:border-rosa-500"
                    rows={4}
                    placeholder="Como podemos ajudar?"
                  ></textarea>
                </div>
                <Button variant="rosa" className="w-full">Enviar Mensagem</Button>
                <p className="text-[10px] text-rosa-600 mt-2 uppercase tracking-widest">
                  Ou mande direto pelo WhatsApp para atendimento mais rápido.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}