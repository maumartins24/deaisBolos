"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { signIn } from "@/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Lock, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export default function AdminLogin() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [accessError, setAccessError] = useState("");

  useEffect(() => {
    const err = searchParams.get("error");
    if (err) setAccessError(err);
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await signIn(email, password);
      if (result.success) {
        // Simular sessão
        localStorage.setItem(
          "confeitaria-admin-session",
          JSON.stringify(result.user)
        );
        router.push("/admin");
        router.refresh();
      } else {
        setError("E-mail ou senha inválidos");
      }
    } catch {
      setError("Erro ao fazer login. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-creme-100 px-4">
      <div className="w-full max-w-md bg-white rounded-3xl border border-rosa-100 shadow-xl p-8">
        <div className="text-center mb-8">
          <span className="text-3xl font-great-vibes text-rosa-700 mb-2">🍰</span>
          <h2 className="font-display text-2xl font-bold text-rosa-900">
            Painel Administrativo
          </h2>
          <p className="text-rosa-600 text-sm">Acesso restrito à confeiteira</p>
        </div>

        {accessError === "sem_acesso" && (
          <div className="mb-6 p-3 rounded-xl bg-red-50 text-red-600 text-sm flex items-center gap-2">
            <AlertCircle size={16} /> Você precisa estar logado para acessar o admin.
          </div>
        )}

        {error && (
          <div className="mb-6 p-3 rounded-xl bg-red-50 text-red-600 text-sm flex items-center gap-2">
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-rosa-800">E-mail</label>
            <div className="relative">
              <Mail size={18} className="absolute left-3 top-3 text-rosa-500" />
              <Input
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-rosa-800">Senha</label>
            <div className="relative">
              <Lock size={18} className="absolute left-3 top-3 text-rosa-500" />
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Button
            type="submit"
            variant="rosa"
            className="w-full"
            disabled={loading}
          >
            {loading ? "Entrando..." : "Entrar"}
          </Button>
        </form>

        <p className="mt-8 text-center text-xs text-rosa-500">
          Desenvolvido para Confeitaria de Bolos • {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
}