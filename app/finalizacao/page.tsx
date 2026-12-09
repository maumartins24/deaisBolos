"use client";

import { useEffect, useState } from "react";
import { useCartStore } from "@/store/cart";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { Phone, Calendar, MapPin, Mail, CheckCircle, X } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { z } from "zod";
import { createBrowserClient } from "@/lib/supabase/browser";

const formSchema = z.object({
  nome: z.string().min(2, "Nome é obrigatório"),
  telefone: z.string().min(10, "Telefone é obrigatório"),
  email: z.string().email("E-mail inválido").optional().or(z.literal("")),
  dataDesejada: z.string().min(1, "Data é obrigatória"),
  tipoEntrega: z.enum(["retirada", "delivery"]),
  endereco: z.string().optional(),
  observacoes: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const DEFAULT_WHATSAPP = "5511994246819";

export default function Finalizacao() {
  const items = useCartStore((state) => state.items);
  const subtotal = useCartStore((state) => state.subtotal());
  const clear = useCartStore((state) => state.clear);

  const [whatsappNumber, setWhatsAppNumber] = useState<string>(DEFAULT_WHATSAPP);
  const [formData, setFormData] = useState<FormData>({
    nome: "",
    telefone: "",
    email: "",
    dataDesejada: "",
    tipoEntrega: "retirada",
    endereco: "",
    observacoes: "",
  });
  const [erros, setErros] = useState<Partial<Record<keyof FormData, string>>>({});
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const supabase = createBrowserClient();
        const { data, error } = await supabase
          .from("site_settings")
          .select("whatsapp_number")
          .eq("id", 1)
          .single();
        if (!error && data?.whatsapp_number) {
          setWhatsAppNumber(data.whatsapp_number);
        }
      } catch {
        // Usar padrão se falhar
      }
    };
    fetchSettings();
  }, []);

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <section className="py-24 px-6 text-center">
          <h2 className="font-display text-3xl font-bold text-rosa-900 mb-4">
            Seu orçamento está vazio
          </h2>
          <p className="text-rosa-600 mb-8">
            Adicione produtos do cardápio para começar seu orçamento.
          </p>
          <Button variant="rosa" href="/catalogo" className="w-full md:w-auto">
            Ver Cardápio
          </Button>
        </section>
        <Footer />
      </div>
    );
  }

  const handleChange = (campo: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [campo]: value }));
    if (erros[campo]) setErros((prev) => ({ ...prev, [campo]: undefined }));
  };

  const gerarMensagemWhatsApp = () => {
    const linhas: string[] = [];
    linhas.push("🍰 *NOVO ORÇAMENTO - Confeitaria*");
    linhas.push("");
    linhas.push(`👤 *Cliente:* ${formData.nome}`);
    linhas.push(`📞 *Telefone:* ${formData.telefone}`);
    if (formData.email) linhas.push(`📧 *E-mail:* ${formData.email}`);
    linhas.push(`📅 *Data desejada:* ${formData.dataDesejada}`);
    linhas.push(
      `🚚 *Entrega:* ${formData.tipoEntrega === "retirada" ? "Retirada na loja" : "Delivery"}${
        formData.endereco ? ` - ${formData.endereco}` : ""
      }`
    );
    linhas.push("");
    linhas.push("📋 *Itens:*");
    linhas.push("");

    items.forEach((item, i) => {
      linhas.push(`${i + 1}. ${item.productName}`);
      linhas.push(`   • Quantidade: ${item.quantity}x`);
      if (item.observations) linhas.push(`   • Observação: "${item.observations}"`);
      linhas.push(`   *Subtotal: ${formatPrice(item.basePrice * item.quantity)}*`);
      linhas.push("");
    });

    linhas.push("---");
    linhas.push("");
    linhas.push(`💰 *Total Estimado: ${formatPrice(subtotal)}*`);
    linhas.push(`⏱️ *Prazo de produção: 7 dias úteis*`);
    if (formData.observacoes) {
      linhas.push(`📝 *Observações gerais:* ${formData.observacoes}`);
      linhas.push("");
    }
    linhas.push("---");
    linhas.push("*Esta é uma solicitação de orçamento. Valores e disponibilidade serão confirmados pela confeiteira.*");

    return linhas.join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const resultado = formSchema.safeParse(formData);
    if (!resultado.success) {
      const novoErros: Partial<Record<keyof FormData, string>> = {};
      resultado.error.issues.forEach((err: any) => {
        const campo = err.path[0] as keyof FormData;
        novoErros[campo] = err.message;
      });
      setErros(novoErros);
      return;
    }

    setEnviando(true);
    const mensagem = gerarMensagemWhatsApp();
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, "_blank");

    setEnviando(false);
    setEnviado(true);
    clear();
  };

  if (enviado) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <section className="py-24 px-6 flex items-center justify-center">
          <div className="max-w-md w-full text-center bg-white p-8 rounded-[2rem] border border-rosa-100 shadow-medium">
            <div className="w-16 h-16 bg-rosa-100 text-rosa-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={32} />
            </div>
            <h2 className="font-display text-2xl font-bold text-rosa-900 mb-3">
              Orçamento enviado!
            </h2>
            <p className="text-rosa-600 mb-8 leading-relaxed">
              Sua solicitação foi encaminhada pelo WhatsApp. Nossa confeiteira retornará em até 1 dia útil.
            </p>
            <p className="text-sm text-rosa-500 mb-6 uppercase tracking-widest">
              ⏱️ Prazo de produção: 7 dias úteis
            </p>
            <Button variant="rosa" className="w-full" onClick={() => window.location.href = "/"}>
              Fazer novo orçamento
            </Button>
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
        <div className="max-w-3xl mx-auto">
          <div className="lg:grid lg:grid-cols-3 lg:gap-8">
            {/* Formulário */}
            <div className="lg:col-span-2">
              <h2 className="font-display text-3xl font-bold text-rosa-900 mb-4">
                Finalize seu orçamento
              </h2>
              <p className="text-rosa-600 mb-8">
                Preencha seus dados e enviaremos a solicitação pelo WhatsApp.
              </p>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-rosa-800">
                      Nome completo
                    </label>
                    <input
                      className="w-full rounded-[2rem] border border-rosa-200 bg-white px-5 py-3 text-sm shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa-400 focus-visible:border-rosa-500"
                      value={formData.nome}
                      onChange={(e) => handleChange("nome", e.target.value)}
                      placeholder="Maria Silva"
                    />
                    {erros.nome && <span className="text-[10px] text-red-500">{erros.nome}</span>}
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-rosa-800">
                      Telefone
                    </label>
                    <input
                      type="tel"
                      className="w-full rounded-[2rem] border border-rosa-200 bg-white px-5 py-3 text-sm shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa-400 focus-visible:border-rosa-500"
                      value={formData.telefone}
                      onChange={(e) => handleChange("telefone", e.target.value)}
                      placeholder="(11) 99999-9999"
                    />
                    {erros.telefone && <span className="text-[10px] text-red-500">{erros.telefone}</span>}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-rosa-800">E-mail (opcional)</label>
                  <input
                    type="email"
                    className="w-full rounded-[2rem] border border-rosa-200 bg-white px-5 py-3 text-sm shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa-400 focus-visible:border-rosa-500"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="maria@email.com"
                  />
                  {erros.email && <span className="text-[10px] text-red-500">{erros.email}</span>}
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-rosa-800">Data desejada</label>
                  <input
                    type="date"
                    className="w-full rounded-[2rem] border border-rosa-200 bg-white px-5 py-3 text-sm shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa-400 focus-visible:border-rosa-500"
                    value={formData.dataDesejada}
                    onChange={(e) => handleChange("dataDesejada", e.target.value)}
                  />
                  {erros.dataDesejada && <span className="text-[10px] text-red-500">{erros.dataDesejada}</span>}
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-rosa-800">Tipo de entrega</label>
                  <div className="flex gap-6">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="radio"
                        name="tipoEntrega"
                        value="retirada"
                        checked={formData.tipoEntrega === "retirada"}
                        onChange={() => handleChange("tipoEntrega", "retirada")}
                        className="accent-rosa-500"
                      />
                      Retirada na loja
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="radio"
                        name="tipoEntrega"
                        value="delivery"
                        checked={formData.tipoEntrega === "delivery"}
                        onChange={() => handleChange("tipoEntrega", "delivery")}
                        className="accent-rosa-500"
                      />
                      Delivery
                    </label>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-rosa-800">
                    Endereço (se delivery)
                  </label>
                  <input
                    className="w-full rounded-[2rem] border border-rosa-200 bg-white px-5 py-3 text-sm shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa-400 focus-visible:border-rosa-500"
                    value={formData.endereco}
                    onChange={(e) => handleChange("endereco", e.target.value)}
                    placeholder="Rua, número, bairro..."
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-rosa-800">
                    Observações gerais
                  </label>
                  <textarea
                    className="w-full rounded-[2rem] border border-rosa-200 bg-white px-5 py-3 text-sm shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosa-400 focus-visible:border-rosa-500"
                    rows={3}
                    value={formData.observacoes}
                    onChange={(e) => handleChange("observacoes", e.target.value)}
                    placeholder="Ex: Entregar embalado para presente..."
                  />
                </div>

                <Button
                  type="submit"
                  variant="rosa"
                  size="lg"
                  className="w-full mt-2"
                  disabled={enviando}
                >
                  {enviando ? "Enviando..." : "Enviar Orçamento pelo WhatsApp"}
                </Button>
              </form>
            </div>

            {/* Resumo ao lado */}
            <div className="lg:col-span-1 mt-8 lg:mt-0">
              <div className="bg-rosa-50 p-6 rounded-[2rem] border border-rosa-100 shadow-sm">
                <h3 className="font-bold text-rosa-900 mb-4">Resumo</h3>
                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.productId} className="flex flex-col gap-1">
                      <span className="text-sm font-medium text-rosa-900">{item.productName}</span>
                      <span className="text-xs text-rosa-600 uppercase tracking-widest">{item.quantity}x • {formatPrice(item.basePrice * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between pt-4 border-t border-rosa-200">
                  <span className="font-medium text-rosa-700">Total</span>
                  <span className="font-bold text-rosa-900 text-lg">{formatPrice(subtotal)}</span>
                </div>
                <div className="mt-4 p-4 bg-white rounded-xl border border-rosa-100">
                  <div className="flex items-start gap-2 text-xs text-rosa-600 leading-relaxed">
                    <Calendar size={14} className="mt-0.5" />
                    <span>Prazo: 7 dias úteis para produção</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}