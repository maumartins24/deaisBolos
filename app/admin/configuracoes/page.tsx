"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Phone, Clock, Palette, Settings } from "lucide-react";

type SettingsForm = {
  whatsapp_number: string;
  default_lead_time_days: string;
  primary_color: string;
  secondary_color: string;
  accent_color: string;
  hero_title: string;
  hero_subtitle: string;
};

const INITIAL_SETTINGS: SettingsForm = {
  whatsapp_number: "5511994246819",
  default_lead_time_days: "7",
  primary_color: "#f8d5e1",
  secondary_color: "#fff0f5",
  accent_color: "#d4a5b8",
  hero_title: "Bolos Feitos com Carinho",
  hero_subtitle: "Encomende seu bolo personalizado para qualquer ocasião",
};

export default function AdminConfiguracoes() {
  const [form, setForm] = useState<SettingsForm>(INITIAL_SETTINGS);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Configurações salvas! (Conectar ao Supabase)");
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="flex items-center gap-2">
        <Settings size={24} className="text-rosa-600" />
        <h1 className="font-display text-3xl font-bold text-rosa-900">Configurações Gerais</h1>
      </div>
      <p className="text-rosa-600">Personalize a aparência e contatos do site.</p>

      <Card className="bg-white border border-rosa-100 shadow-soft">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-rosa-900">Contato e Prazo</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Phone size={20} className="text-rosa-600" />
              <label className="font-medium text-rosa-800">WhatsApp</label>
            </div>
            <Input
              type="tel"
              value={form.whatsapp_number}
              onChange={(e) => setForm((p) => ({ ...p, whatsapp_number: e.target.value }))}
              placeholder="5511994246819"
            />
            <p className="text-xs text-rosa-500">Use o formato internacional com código do país.</p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Clock size={20} className="text-rosa-600" />
              <label className="font-medium text-rosa-800">Prazo padrão de produção (dias úteis)</label>
            </div>
            <Input
              type="number"
              value={form.default_lead_time_days}
              onChange={(e) => setForm((p) => ({ ...p, default_lead_time_days: e.target.value }))}
              placeholder="7"
            />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white border border-rosa-100 shadow-soft">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-rosa-900">Cores do Tema</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              ["primary_color", "Primária"],
              ["secondary_color", "Secundária"],
              ["accent_color", "Destaque"],
            ].map((item) => {
              const key = item[0];
              const label = item[1];
              return (
                <div key={key} className="space-y-2">
                  <label className="block text-sm font-medium text-rosa-800">{label}</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={(form as any)[key]}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, [key]: e.target.value }))
                      }
                      className="h-10 w-10 rounded-xl cursor-pointer border-0 bg-transparent"
                    />
                    <Input
                      value={(form as any)[key]}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, [key]: e.target.value }))
                      }
                      className="w-32 text-xs"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white border border-rosa-100 shadow-soft">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-rosa-900">Hero Section</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-rosa-800">Título Principal</label>
            <Input
              value={form.hero_title}
              onChange={(e) => setForm((p) => ({ ...p, hero_title: e.target.value }))}
              placeholder="Bolos Feitos com Carinho"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-rosa-800">Subtítulo</label>
            <Input
              value={form.hero_subtitle}
              onChange={(e) => setForm((p) => ({ ...p, hero_subtitle: e.target.value }))}
              placeholder="Encomende seu bolo personalizado..."
            />
          </div>
        </CardContent>
      </Card>

      <div className="pt-4">
        <Button variant="rosa" onClick={handleSubmit} className="w-full md:w-auto">
          Salvar Configurações
        </Button>
      </div>
    </div>
  );
}