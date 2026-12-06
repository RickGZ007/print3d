// ─────────────────────────────────────────────────────────────────────────────
// src/services/api.js — CRUD via Firebase Firestore
// ─────────────────────────────────────────────────────────────────────────────
import { db } from "../lib/firebase";
import {
  collection, doc, getDocs, getDoc, addDoc, updateDoc, deleteDoc,
  query, where, serverTimestamp, setDoc,
} from "firebase/firestore";

function docToObj(d) {
  return { id: d.id, ...d.data() };
}

// Ordena no JavaScript (evita precisar de índices compostos no Firestore)
function ordenarPor(arr, campo, asc = true) {
  return [...arr].sort((a, b) => {
    const va = a[campo], vb = b[campo];
    if (va == null) return 1;
    if (vb == null) return -1;
    if (va < vb) return asc ? -1 : 1;
    if (va > vb) return asc ? 1 : -1;
    return 0;
  });
}

// ── PROJETOS ──────────────────────────────────────────────────────────────────
export const projetosApi = {
  async listar() {
    const snap = await getDocs(collection(db, "projects"));
    const arr = snap.docs.map(docToObj);
    // Ordena por created_at desc no JS
    return arr.sort((a, b) => {
      const ta = a.created_at?.seconds || 0;
      const tb = b.created_at?.seconds || 0;
      return tb - ta;
    });
  },
  async criar(dados) {
    const { id, ...limpo } = dados;
    const ref = await addDoc(collection(db, "projects"), {
      ...limpo,
      created_at: serverTimestamp(),
    });
    const novo = await getDoc(ref);
    return docToObj(novo);
  },
  async atualizar(id, dados) {
    const { id: _, created_at, ...limpo } = dados;
    await updateDoc(doc(db, "projects", id), limpo);
    const atualizado = await getDoc(doc(db, "projects", id));
    return docToObj(atualizado);
  },
  async excluir(id) {
    await deleteDoc(doc(db, "projects", id));
  },
};

// ── FILAMENTOS (CORES) ────────────────────────────────────────────────────────
export const coresApi = {
  async listar() {
    const snap = await getDocs(collection(db, "filaments"));
    return ordenarPor(snap.docs.map(docToObj), "ordem", true);
  },
  async toggle(id, emEstoqueAtual) {
    await updateDoc(doc(db, "filaments", id), { em_estoque: !emEstoqueAtual });
    const atualizado = await getDoc(doc(db, "filaments", id));
    return docToObj(atualizado);
  },
};

// ── MATERIAIS ─────────────────────────────────────────────────────────────────
export const materiaisApi = {
  async listar() {
    const snap = await getDocs(collection(db, "materials"));
    const arr = snap.docs.map(docToObj);
    return arr.sort((a, b) => {
      const ta = a.created_at?.seconds || 0;
      const tb = b.created_at?.seconds || 0;
      return ta - tb;
    });
  },
  // Filtra ativos no JS — sem where + orderBy que exige índice
  async listarAtivos() {
    const snap = await getDocs(collection(db, "materials"));
    const arr = snap.docs.map(docToObj).filter((m) => m.ativo === true);
    return arr.sort((a, b) => {
      const ta = a.created_at?.seconds || 0;
      const tb = b.created_at?.seconds || 0;
      return ta - tb;
    });
  },
  async criar(dados) {
    const { id, ...limpo } = dados;
    const ref = await addDoc(collection(db, "materials"), {
      ...limpo,
      created_at: serverTimestamp(),
    });
    const novo = await getDoc(ref);
    return docToObj(novo);
  },
  async atualizar(id, dados) {
    const { id: _, created_at, ...limpo } = dados;
    await updateDoc(doc(db, "materials", id), limpo);
    const atualizado = await getDoc(doc(db, "materials", id));
    return docToObj(atualizado);
  },
  async excluir(id) {
    await deleteDoc(doc(db, "materials", id));
  },
  async toggleAtivo(id, ativoAtual) {
    await updateDoc(doc(db, "materials", id), { ativo: !ativoAtual });
    const atualizado = await getDoc(doc(db, "materials", id));
    return docToObj(atualizado);
  },
};

// ── CATEGORIAS ────────────────────────────────────────────────────────────────
export const categoriasApi = {
  async listar() {
    const snap = await getDocs(collection(db, "categories"));
    return ordenarPor(snap.docs.map(docToObj), "nome", true);
  },
  async criar(dados) {
    const { id, ...limpo } = dados;
    const ref = await addDoc(collection(db, "categories"), limpo);
    const novo = await getDoc(ref);
    return docToObj(novo);
  },
  async excluir(id) {
    await deleteDoc(doc(db, "categories", id));
  },
};

// ── CONFIGURAÇÕES DO SITE ─────────────────────────────────────────────────────
export const configApi = {
  async get(key) {
    const snap = await getDoc(doc(db, "site_config", key));
    return snap.exists() ? snap.data().value : null;
  },
  async getMultiple(keys) {
    const result = {};
    await Promise.all(
      keys.map(async (key) => {
        const snap = await getDoc(doc(db, "site_config", key));
        if (snap.exists()) result[key] = snap.data().value;
      })
    );
    return result;
  },
  async set(key, value) {
    await setDoc(doc(db, "site_config", key), { value }, { merge: true });
    return { key, value };
  },
};

// ── UTILITÁRIO: LIMPAR TUDO (usado no seed) ──────────────────────────────────
export async function limparColecao(nome) {
  const snap = await getDocs(collection(db, nome));
  await Promise.all(snap.docs.map((d) => deleteDoc(doc(db, nome, d.id))));
}
