// ─────────────────────────────────────────────────────────────────────────────
// src/lib/firebase.js
//
// Conexão com o Firebase — substitui o Supabase.
// A apiKey do Firebase pode ser pública (não é secreta).
// O que protege os dados são as REGRAS do Firestore que você configurou.
// ─────────────────────────────────────────────────────────────────────────────
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId:             import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);

// Exporta o banco (Firestore) e a autenticação
export const db   = getFirestore(app);
export const auth = getAuth(app);
