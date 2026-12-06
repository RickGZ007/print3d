// ─────────────────────────────────────────────────────────────────────────────
// src/context/AuthContext.jsx — Autenticação via Firebase Auth
// ─────────────────────────────────────────────────────────────────────────────
import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../lib/firebase";
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Escuta mudanças de login em tempo real
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  // Login com email + senha
  const login = async (email, password) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return { success: true };
    } catch (err) {
      // Traduz os erros mais comuns do Firebase para português
      const msgs = {
        "auth/invalid-credential": "Email ou senha incorretos.",
        "auth/invalid-email":      "Email inválido.",
        "auth/user-not-found":     "Usuário não encontrado.",
        "auth/wrong-password":     "Senha incorreta.",
        "auth/too-many-requests":  "Muitas tentativas. Tente mais tarde.",
      };
      return { success: false, message: msgs[err.code] || err.message };
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}
