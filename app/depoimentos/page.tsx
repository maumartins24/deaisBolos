"use client";

import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const depoimentos = [
  {
    nome: "Ana Paula",
    evento: "Aniversário da Helena (5 anos)",
    texto: "O bolo ficou lindíssimo e delicioso! Todos os convidados elogiaram. Super recomendo a confeiteira!",
    estrelas: 5,
    imagem: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
  {
    nome: "Carlos M.",
    evento: "Casamento",
    texto: "Atendimento impecável, entrega no prazo e o bolo de casamento estava maravilhoso. Com certeza contrataria novamente.",
    estrelas: 5,
    imagem: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  },
  {
    nome: "Fernanda L.",
    evento: "Chá de Bebê",
    texto: "Doces finos maravilhosos e bolo personalizado exatamente como imaginei. A atenção aos detalhes é incrível.",
    estrelas: 5,
    imagem: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
  },
  {
    nome: "Roberto S.",
    evento: "Aniversário corporativo",
    texto: "Pontualidade, sabor e apresentação impecáveis. Nossos colaboradores adoraram os doces.",
    estrelas: 4,
    imagem: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
  {
    nome: "Juliana P.",
    evento: "Bodas",
    texto: "Surpreendi meu marido com um bolo lindo e delicioso. Tudo feito com muito carinho!",
    estrelas: 5,
    imagem: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=200&q=80",
  },
];

export default function Depoimentos() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-display text-3xl font-bold text-rosa-900 mb-3">Depoimentos</h1>
            <p className="text-rosa-600">O que nossos clientes estão dizendo</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {depoimentos.map((dep, i) => (
              <motion.div
                whileHover={{ y: -4 }}
                key={i}
                className="p-8 rounded-[2rem] border border-rosa-100 bg-rosa-50 shadow-sm"
              >
                <div className="flex items-center gap-1 text-rosa-500 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={18} fill={star <= dep.estrelas ? "currentColor" : "none"} />
                  ))}
                </div>
                <p className="text-rosa-700 leading-relaxed mb-6 italic text-sm">
                  "{dep.texto}"
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={dep.imagem}
                    alt={dep.nome}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-rosa-900 text-sm">{dep.nome}</p>
                    <p className="text-[10px] text-rosa-500 uppercase tracking-widest">{dep.evento}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link href="/catalogo">
              <Button variant="rosa">Ver Cardápio</Button>
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}