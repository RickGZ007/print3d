// ─────────────────────────────────────────────────────────────────────────────
// CategoriasAdmin.jsx — CRUD de categorias com cor personalizada
// ─────────────────────────────────────────────────────────────────────────────
import { useState, useEffect } from "react";
import { Plus, Trash2, Loader2, AlertCircle, RefreshCw, Tag, X } from "lucide-react";
import { categoriasApi } from "../../services/api";

// Cores sugeridas para escolha rápida
const CORES_SUGERIDAS = [
  "#60a5fa", "#f472b6", "#a78bfa", "#4ade80", "#facc15",
  "#38bdf8", "#fb923c", "#f87171", "#34d399", "#c084fc",
];

export default function CategoriasAdmin() {
  const [categorias, setCategorias] = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [erro,       setErro]       = useState("");
  const [nome,       setNome]       = useState("");
  const [cor,        setCor]        = useState(CORES_SUGERIDAS[0]);
  const [salvando,   setSalvando]   = useState(false);
  const [deleteId,   setDeleteId]   = useState(null);

  const fetchCategorias = async () => {
    setLoading(true); setErro("");
    try { setCategorias(await categoriasApi.listar()); }
    catch (err) { setErro(err.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchCategorias(); }, []);

  const adicionar = async (e) => {
    e.preventDefault();
    if (!nome.trim()) { setErro("Digite o nome da categoria."); return; }
    // Impede duplicada
    if (categorias.some((c) => c.nome.toLowerCase() === nome.trim().toLowerCase())) {
      setErro("Já existe uma categoria com esse nome."); return;
    }
    setSalvando(true); setErro("");
    try {
      const nova = await categoriasApi.criar({ nome: nome.trim(), cor });
      setCategorias((prev) => [...prev, nova]);
      setNome("");
      setCor(CORES_SUGERIDAS[0]);
    } catch (err) { setErro(err.message); }
    finally { setSalvando(false); }
  };

  const excluir = async () => {
    try {
      await categoriasApi.excluir(deleteId);
      setCategorias((prev) => prev.filter((c) => c.id !== deleteId));
      setDeleteId(null);
    } catch (err) { setErro(err.message); }
  };

  if (loading) return (
    <div className="flex items-center justify-center py-20 gap-3 text-secondary">
      <Loader2 className="w-5 h-5 animate-spin text-accent" />
      <span className="text-sm">Carregando categorias...</span>
    </div>
  );

  return (
    <div className="flex flex-col gap-6">
      {erro && <div className="alert-error"><AlertCircle className="w-4 h-4" /><p className="flex-1">{erro}</p></div>}

      {/* Formulário de nova categoria */}
      <form onSubmit={adicionar} className="surface border-accent/20 p-5 flex flex-col gap-4">
        <h2 className="font-bold text-primary flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4 text-accent" /> Nova categoria
        </h2>

        <div className="flex flex-col sm:flex-row gap-3">
          <input type="text" value={nome} onChange={(e) => setNome(e.target.value)}
            placeholder="Nome da categoria (ex: Chaveiros)" className="form-input flex-1" />
          <button type="submit" disabled={salvando} className="btn-primary justify-center disabled:opacity-50">
            {salvando ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
            Adicionar
          </button>
        </div>

        {/* Seletor de cor */}
        <div>
          <p className="text-xs text-muted mb-2">Cor do badge:</p>
          <div className="flex items-center gap-2 flex-wrap">
            {CORES_SUGERIDAS.map((c) => (
              <button key={c} type="button" onClick={() => setCor(c)}
                className={`w-8 h-8 rounded-lg border-2 transition-all ${cor === c ? "border-primary scale-110" : "border-transparent"}`}
                style={{ backgroundColor: c }} />
            ))}
            {/* Seletor livre */}
            <label className="w-8 h-8 rounded-lg border-2 border-border-strong flex items-center justify-center cursor-pointer overflow-hidden relative">
              <input type="color" value={cor} onChange={(e) => setCor(e.target.value)}
                className="absolute inset-0 opacity-0 cursor-pointer" />
              <span className="text-[8px] text-muted">+</span>
            </label>
            {/* Preview */}
            <span className="ml-2 text-xs font-semibold px-2.5 py-1 rounded-full"
              style={{ backgroundColor: cor + "22", color: cor }}>
              {nome || "Preview"}
            </span>
          </div>
        </div>
      </form>

      {/* Lista de categorias */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-semibold text-muted uppercase tracking-wide flex items-center gap-2">
            <Tag className="w-3.5 h-3.5" /> {categorias.length} categorias
          </p>
          <button onClick={fetchCategorias} className="btn-secondary text-xs gap-1.5 py-1.5">
            <RefreshCw className="w-3.5 h-3.5" /> Atualizar
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {categorias.map((cat) => (
            <div key={cat.id}
              className="flex items-center gap-2 pl-3 pr-2 py-2 rounded-xl border"
              style={{ backgroundColor: cat.cor + "18", borderColor: cat.cor + "44" }}>
              <span className="text-sm font-semibold" style={{ color: cat.cor }}>{cat.nome}</span>
              <button onClick={() => setDeleteId(cat.id)}
                className="p-1 rounded-md hover:bg-error/20 text-muted hover:text-error transition-colors">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
          {categorias.length === 0 && (
            <p className="text-secondary text-sm">Nenhuma categoria. Adicione a primeira acima.</p>
          )}
        </div>
      </div>

      {/* Modal de confirmação */}
      {deleteId && (
        <div className="fixed inset-0 z-50 bg-overlay backdrop-blur-sm flex items-center justify-center p-4">
          <div className="surface p-6 max-w-sm w-full shadow-2xl">
            <h3 className="font-bold text-primary text-lg mb-2">Excluir categoria</h3>
            <p className="text-secondary text-sm mb-6">
              Os projetos que usam essa categoria não serão apagados, mas a categoria some da lista.
            </p>
            <div className="flex gap-3">
              <button onClick={excluir}
                className="flex-1 bg-error hover:bg-error/80 text-white font-bold py-2.5 rounded-xl text-sm">
                Sim, excluir
              </button>
              <button onClick={() => setDeleteId(null)} className="btn-secondary flex-1 justify-center">Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
