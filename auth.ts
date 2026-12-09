"use client";

export async function signOut() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("confeitaria-admin-session");
    window.location.href = "/admin/login";
  }
}

export async function signIn(email: string, password: string) {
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