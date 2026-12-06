// ─────────────────────────────────────────────────────────────────────────────
// SeedPage.jsx — LIMPA tudo e recria os dados iniciais.
// Seguro rodar várias vezes: apaga os duplicados antes de inserir.
// Acesse /seed logado. Cria cores, materiais, categorias e textos.
// ─────────────────────────────────────────────────────────────────────────────
import { useState } from "react";
import { db } from "../lib/firebase";
import { collection, addDoc, doc, setDoc, serverTimestamp } from "firebase/firestore";
import { limparColecao } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const CORES = [
  { nome: "Branco",       hex: "#F5F5F5", em_estoque: true,  ordem: 1 },
  { nome: "Preto",        hex: "#1C1C1C", em_estoque: true,  ordem: 2 },
  { nome: "Cinza",        hex: "#6B7280", em_estoque: true,  ordem: 3 },
  { nome: "Vermelho",     hex: "#DC2626", em_estoque: true,  ordem: 4 },
  { nome: "Laranja",      hex: "#F97316", em_estoque: true,  ordem: 5 },
  { nome: "Amarelo",      hex: "#EAB308", em_estoque: false, ordem: 6 },
  { nome: "Verde",        hex: "#16A34A", em_estoque: true,  ordem: 7 },
  { nome: "Azul",         hex: "#2563EB", em_estoque: true,  ordem: 8 },
  { nome: "Roxo",         hex: "#7C3AED", em_estoque: false, ordem: 9 },
  { nome: "Rosa",         hex: "#EC4899", em_estoque: true,  ordem: 10 },
  { nome: "Marrom",       hex: "#92400E", em_estoque: false, ordem: 11 },
  { nome: "Transparente", hex: "#E0F2FE", em_estoque: true,  ordem: 12 },
];

const MATERIAIS = [
  { nome: "PLA",  descricao: "Polímero biodegradável, fácil de imprimir. Ideal para protótipos, decoração e peças de baixo esforço mecânico.", destaque: "Acabamento premium", ativo: true, resistencia: 3, acabamento: 5, facilidade: 5, flexibilidade: 2 },
  { nome: "ABS",  descricao: "Termoplástico resistente ao calor e impactos. Escolha certa para peças funcionais e uso industrial.",             destaque: "Alta resistência",   ativo: true, resistencia: 5, acabamento: 3, facilidade: 3, flexibilidade: 3 },
  { nome: "PETG", descricao: "Equilibra resistência química, boa transparência e facilidade de impressão. Versátil para uso geral.",            destaque: "Mais versátil",      ativo: true, resistencia: 4, acabamento: 4, facilidade: 4, flexibilidade: 4 },
];

// 6 categorias padrão com cores
const CATEGORIAS = [
  { nome: "Industrial",   cor: "#60a5fa" },
  { nome: "Decoração",    cor: "#f472b6" },
  { nome: "Prototipagem", cor: "#a78bfa" },
  { nome: "Medicina",     cor: "#4ade80" },
  { nome: "Educação",     cor: "#facc15" },
  { nome: "Utilidades",   cor: "#38bdf8" },
];

export default function SeedPage() {
  const { isAuthenticated } = useAuth();
  const [status, setStatus] = useState("");
  const [rodando, setRodando] = useState(false);
  const [feito, setFeito] = useState(false);

  const popular = async () => {
    setRodando(true);
    try {
      setStatus("Limpando dados antigos...");
      await limparColecao("filaments");
      await limparColecao("materials");
      await limparColecao("categories");

      setStatus("Inserindo cores...");
      for (const cor of CORES) await addDoc(collection(db, "filaments"), cor);

      setStatus("Inserindo materiais...");
      for (const mat of MATERIAIS) await addDoc(collection(db, "materials"), { ...mat, created_at: serverTimestamp() });

      setStatus("Inserindo categorias...");
      for (const cat of CATEGORIAS) await addDoc(collection(db, "categories"), cat);

      setStatus("Inserindo textos...");
      await setDoc(doc(db, "site_config", "sobre_titulo"), { value: "Feitos para fazer" });
      await setDoc(doc(db, "site_config", "sobre_texto"), {
        value: "Somos uma empresa especializada em impressão 3D FDM de alta qualidade, atendendo desde makers e designers até indústrias que precisam de peças funcionais de precisão. Nosso objetivo: transformar qualquer arquivo em objeto com velocidade, qualidade e custo acessível.",
      });

      setStatus("✅ Banco limpo e populado com sucesso!");
      setFeito(true);
    } catch (err) {
      setStatus("❌ Erro: " + err.message);
    } finally {
      setRodando(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-page flex items-center justify-center p-4">
        <div className="surface p-8 max-w-md text-center">
          <h1 className="text-xl font-display font-bold text-primary mb-3">Seed do banco</h1>
          <p className="text-secondary text-sm mb-6">Você precisa estar logado para popular o banco.</p>
          <Link to="/admin/login" className="btn-primary justify-center">Fazer login primeiro</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-page flex items-center justify-center p-4">
      <div className="surface p-8 max-w-md text-center">
        <h1 className="text-xl font-display font-bold text-primary mb-3">Resetar banco inicial</h1>
        <p className="text-secondary text-sm mb-2">
          Isso <strong className="text-error">apaga</strong> cores, materiais e categorias existentes
          e recria os dados padrão (limpos, sem duplicados).
        </p>
        <p className="text-xs text-muted mb-6">
          ⚠️ Os PROJETOS não são afetados — só cores, materiais e categorias.
        </p>

        {!feito ? (
          <button onClick={popular} disabled={rodando}
            className="btn-primary justify-center w-full disabled:opacity-50">
            {rodando ? "Processando..." : "Limpar e recriar dados"}
          </button>
        ) : (
          <Link to="/admin" className="btn-primary justify-center w-full">Ir para o admin</Link>
        )}

        {status && <p className="text-sm text-secondary mt-4">{status}</p>}
      </div>
    </div>
  );
}
