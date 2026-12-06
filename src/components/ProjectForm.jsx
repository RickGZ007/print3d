import { useState, useEffect } from "react";
import { Save, X, ImageIcon, Link, Loader2, ShoppingBag, Calculator } from "lucide-react";
import { NOMES_MATERIAIS } from "../data/mockData";
import { resolveImageUrl } from "../services/imageUtils";
import { categoriasApi, configApi } from "../services/api";

const EMPTY = {
  titulo: "", imagem: "",
  categoria: "", material: NOMES_MATERIAIS[0], finalidade: "", link_loja: "", preco: "",
};

export default function ProjectForm({ projeto, onSave, onCancel, saving }) {
  const [form, setForm]         = useState(EMPTY);
  const [errors, setErrors]     = useState({});
  const [preview, setPreview]   = useState("");
  const [categorias, setCategorias] = useState([]);

  // Mini-calculadora de preço
  const [calcAberta, setCalcAberta] = useState(false);
  const [calcGramas, setCalcGramas] = useState("");
  const [calcHoras, setCalcHoras]   = useState("");
  const [baseCalc, setBaseCalc]     = useState({ preco_kg: 120, valor_hora: 5, margem: 100 });

  // Carrega categorias do banco
  useEffect(() => {
    categoriasApi.listar().then(setCategorias).catch(console.error);
    // Carrega valores base da precificação
    configApi.getMultiple(["preco_kg", "valor_hora", "margem_padrao"]).then((d) => {
      setBaseCalc({
        preco_kg:   d.preco_kg      != null ? Number(d.preco_kg)      : 120,
        valor_hora: d.valor_hora    != null ? Number(d.valor_hora)    : 5,
        margem:     d.margem_padrao != null ? Number(d.margem_padrao) : 100,
      });
    }).catch(console.error);
  }, []);

  // Calcula o preço sugerido e joga no campo
  const calcularPreco = () => {
    const g = parseFloat(calcGramas) || 0;
    const h = parseFloat(calcHoras)  || 0;
    const custo = (g / 1000) * baseCalc.preco_kg + h * baseCalc.valor_hora;
    const preco = custo * (1 + baseCalc.margem / 100);
    setForm((p) => ({ ...p, preco: preco.toFixed(2) }));
    setCalcAberta(false);
  };

  useEffect(() => {
    if (projeto) {
      setForm({
        titulo:     projeto.titulo     || "",
        imagem:     projeto.imagem     || "",
        categoria:  projeto.categoria  || "",
        material:   projeto.material   || NOMES_MATERIAIS[0],
        finalidade: projeto.finalidade || "",
        link_loja:  projeto.link_loja  || "",
        preco:      projeto.preco      || "",
      });
      setPreview(resolveImageUrl(projeto.imagem || ""));
    } else {
      setForm(EMPTY);
      setPreview("");
    }
    setErrors({});
  }, [projeto]);

  // Define a primeira categoria como padrão quando carregar
  useEffect(() => {
    if (!form.categoria && categorias.length > 0 && !projeto) {
      setForm((p) => ({ ...p, categoria: categorias[0].nome }));
    }
  }, [categorias, projeto]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (name === "imagem") setPreview(resolveImageUrl(value));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!form.titulo.trim())     errs.titulo     = "Título é obrigatório.";
    if (!form.categoria.trim())  errs.categoria  = "Escolha uma categoria.";
    if (!form.finalidade.trim()) errs.finalidade = "Finalidade é obrigatória.";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    onSave({
      ...form,
      imagem: form.imagem.trim() ||
        `https://placehold.co/600x400/111827/f97316?text=${encodeURIComponent(form.titulo)}`,
      id: projeto?.id,
    });
  };

  const isDriveLink = form.imagem.includes("drive.google.com");

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>

      {/* Título */}
      <div>
        <label className="form-label">Título do projeto *</label>
        <input type="text" name="titulo" value={form.titulo} onChange={handleChange}
          placeholder="Ex: Suporte industrial modular" className="form-input" />
        {errors.titulo && <p className="text-xs text-error mt-1">{errors.titulo}</p>}
      </div>

      {/* Imagem */}
      <div>
        <label className="form-label"><ImageIcon className="inline w-3.5 h-3.5 mr-1" />Link da imagem</label>
        <input type="text" name="imagem" value={form.imagem} onChange={handleChange}
          placeholder="https://drive.google.com/file/d/... ou https://..."
          className="form-input" />
        {isDriveLink && (
          <div className="flex items-center gap-2 mt-2 text-xs text-success bg-success-bg border border-success-border rounded-lg px-3 py-2">
            <Link className="w-3.5 h-3.5 flex-shrink-0" />
            Link do Google Drive detectado — imagem convertida automaticamente.
          </div>
        )}
        {preview && (
          <div className="mt-3 rounded-xl overflow-hidden border border-border h-40">
            <img src={preview} alt="preview"
              className="w-full h-full object-cover"
              onError={(e) => { e.target.style.display = "none"; }} />
          </div>
        )}
      </div>

      {/* Categoria + Material */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="form-label">Categoria *</label>
          <select name="categoria" value={form.categoria} onChange={handleChange} className="form-input">
            <option value="">Selecione...</option>
            {categorias.map((c) => <option key={c.id} value={c.nome}>{c.nome}</option>)}
          </select>
          {errors.categoria && <p className="text-xs text-error mt-1">{errors.categoria}</p>}
          {categorias.length === 0 && (
            <p className="text-[10px] text-muted mt-1">
              Nenhuma categoria cadastrada. Crie na aba "Categorias".
            </p>
          )}
        </div>
        <div>
          <label className="form-label">Material</label>
          <select name="material" value={form.material} onChange={handleChange} className="form-input">
            {NOMES_MATERIAIS.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
      </div>

      {/* Finalidade */}
      <div>
        <label className="form-label">Finalidade / Descrição *</label>
        <textarea name="finalidade" value={form.finalidade} onChange={handleChange} rows={3}
          placeholder="Descreva o objetivo e uso da peça impressa..."
          className="form-input resize-none" />
        {errors.finalidade && <p className="text-xs text-error mt-1">{errors.finalidade}</p>}
      </div>

      {/* Preço (opcional) + calculadora */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="form-label mb-0">Preço (opcional)</label>
          <button type="button" onClick={() => setCalcAberta(!calcAberta)}
            className="mono-label flex items-center gap-1 hover:opacity-70 transition-opacity">
            <Calculator className="w-3.5 h-3.5" /> {calcAberta ? "Fechar" : "Calcular"}
          </button>
        </div>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary text-sm font-mono-tech">R$</span>
          <input type="number" name="preco" value={form.preco} onChange={handleChange} min="0" step="0.01"
            placeholder="0,00" className="form-input pl-9 font-mono-tech" />
        </div>

        {/* Mini-calculadora embutida */}
        {calcAberta && (
          <div className="mt-3 p-4 rounded-xl border" style={{ backgroundColor: "var(--color-bg-page)", borderColor: "var(--color-accent-border)" }}>
            <p className="mono-label mb-3">// CALCULADORA RÁPIDA</p>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label className="text-[10px] text-muted block mb-1">Peso (gramas)</label>
                <input type="number" min="0" value={calcGramas} onChange={(e) => setCalcGramas(e.target.value)}
                  placeholder="45" className="form-input py-2 text-sm" />
              </div>
              <div>
                <label className="text-[10px] text-muted block mb-1">Tempo (horas)</label>
                <input type="number" min="0" step="0.1" value={calcHoras} onChange={(e) => setCalcHoras(e.target.value)}
                  placeholder="3.5" className="form-input py-2 text-sm" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-muted">
                Base: R${baseCalc.preco_kg}/kg · R${baseCalc.valor_hora}/h · {baseCalc.margem}% margem
              </span>
              <button type="button" onClick={calcularPreco} className="btn-primary py-1.5 text-xs">
                Calcular e usar
              </button>
            </div>
          </div>
        )}
        <p className="text-[10px] text-muted mt-1">
          Configure os valores base na aba "Precificador". O preço fica salvo no projeto.
        </p>
      </div>

      {/* Link da Loja (opcional) */}
      <div>
        <label className="form-label"><ShoppingBag className="inline w-3.5 h-3.5 mr-1" />Link da Loja (opcional)</label>
        <input type="text" name="link_loja" value={form.link_loja} onChange={handleChange}
          placeholder="https://shopee.com.br/produto..."
          className="form-input" />
        <p className="text-[10px] text-muted mt-1">
          Cole o link do produto na loja. Se preenchido, aparece o botão "Comprar" no card. Se vazio, o projeto fica só no portfólio.
        </p>
      </div>

      {/* Ações */}
      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={saving}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100">
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {projeto ? "Salvar alterações" : "Adicionar projeto"}
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary">
          <X className="w-4 h-4" /> Cancelar
        </button>
      </div>
    </form>
  );
}
