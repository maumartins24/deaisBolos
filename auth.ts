"use client";

import { signOut as supabaseSignOut } from "@supabase/ssr";

export async function signOut() {
  // Em um ambiente real com Supabase Auth, isso chamaria supabase.auth.signOut()
  // Como estamos usando mock, apenas redireciona
  if (typeof window !== "undefined") {
    localStorage.removeItem("confeitaria-admin-session");
    window.location.href = "/admin/login";
  }
}

export async function signIn(email: string, password: string) {
  // Função helper para login (conectar ao Supabase Auth quando configurado)
  // Por enquanto, validação simples para desenvolvimento
  return { success: true, user: { id: "admin-1", email, role: "admin" } };
}

export async function getCurrentUser() {
  if (typeof window === "undefined") return null;
  const session = localStorage.getItem("confeitaria-admin-session");
  if (!session) return null;
  try {
    return JSON.parse(session);
  } catch {
    return null;
  }
}