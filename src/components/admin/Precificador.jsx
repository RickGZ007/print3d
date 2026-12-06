// ─────────────────────────────────────────────────────────────────────────────
// Precificador.jsx — calculadora simples de preço de impressão 3D
//
// Fórmula:
//   custo filamento = (gramas / 1000) * preço do kg
//   custo tempo     = horas * valor por hora
//   custo total     = filamento + tempo
//   preço final     = custo total * (1 + margem/100)
//
// Os valores base (preço do kg, valor/hora, margem padrão) ficam salvos
// no site_config e podem ser configurados aqui mesmo.
// ─────────────────────────────────────────────────────────────────────────────
import { useState, useEffect } from "react";
import { Calculator, Settings, Save, Loader2, Check, AlertCircle } from "lucide-react";
import { configApi } from "../../services/api";

// Valores padrão (usados na primeira vez, antes de configurar)
const PADRAO = {
  preco_kg:   120,   // R$ por kg de filamento
  valor_hora: 5,     // R$ por hora de impressão
  margem:     100,   // % de margem de lucro
};

const brl = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function Precificador() {
  // ── Valores base (configuráveis) ──────────────────────────────
  const [base, setBase]         = useState(PADRAO);
  const [carregando, setCarreg] = useState(true);
  const [salvandoBase, setSalvB]= useState(false);
  const [baseSalva, setBaseSalva]= useState(false);
  const [erro, setErro]         = useState("");

  // ── Entradas da calculadora ───────────────────────────────────
  const [gramas, setGramas]     = useState("");
  const [horas, setHoras]       = useState("");
  const [margemCalc, setMargemCalc] = useState("");

  // Carrega os valores base salvos
  useEffect(() => {
    configApi.getMultiple(["preco_kg", "valor_hora", "margem_padrao"])
      .then((data) => {
        const b = {
          preco_kg:   data.preco_kg   != null ? Number(data.preco_kg)   : PADRAO.preco_kg,
          valor_hora: data.valor_hora != null ? Number(data.valor_hora) : PADRAO.valor_hora,
          margem:     data.margem_padrao != null ? Number(data.margem_padrao) : PADRAO.margem,
        };
        setBase(b);
        setMargemCalc(String(b.margem));
      })
      .catch((e) => setErro(e.message))
      .finally(() => setCarreg(false));
  }, []);

  const salvarBase = async () => {
    setSalvB(true); setErro(""); setBaseSalva(false);
    try {
      await configApi.set("preco_kg", base.preco_kg);
      await configApi.set("valor_hora", base.valor_hora);
      await configApi.set("margem_padrao", base.margem);
      setBaseSalva(true);
      setTimeout(() => setBaseSalva(false), 2500);
    } catch (e) { setErro(e.message); }
    finally { setSalvB(false); }
  };

  // ── Cálculo ao vivo ───────────────────────────────────────────
  const g = parseFloat(gramas)   || 0;
  const h = parseFloat(horas)    || 0;
  const m = parseFloat(margemCalc) || 0;

  const custoFilamento = (g / 1000) * base.preco_kg;
  const custoTempo     = h * base.valor_hora;
  const custoTotal     = custoFilamento + custoTempo;
  const precoFinal     = custoTotal * (1 + m / 100);
  const lucro          = precoFinal - custoTotal;

  if (carregando) return (
    <div className="flex items-center justify-center py-20 gap-3 text-secondary">
      <Loader2 className="w-5 h-5 animate-spin text-accent" />
      <span className="text-sm">Carregando precificador...</span>
    </div>
  );

  return (
    <div className="flex flex-col gap-6">
      {erro && <div className="alert-error"><AlertCircle className="w-4 h-4" /><p className="flex-1">{erro}</p></div>}

      {/* ── CALCULADORA ─────────────────────────────────────────── */}
      <div className="surface p-6">
        <div className="flex items-center gap-2 mb-5">
          <Calculator className="w-5 h-5 text-accent" />
          <h2 className="font-display font-bold text-primary text-lg">Calculadora de preço</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="form-label">Peso da peça (gramas)</label>
            <input type="number" min="0" value={gramas} onChange={(e) => setGramas(e.target.value)}
              placeholder="Ex: 45" className="form-input" />
          </div>
          <div>
            <label className="form-label">Tempo de impressão (horas)</label>
            <input type="number" min="0" step="0.1" value={horas} onChange={(e) => setHoras(e.target.value)}
              placeholder="Ex: 3.5" className="form-input" />
          </div>
          <div>
            <label className="form-label">Margem de lucro (%)</label>
            <input type="number" min="0" value={margemCalc} onChange={(e) => setMargemCalc(e.target.value)}
              placeholder="Ex: 100" className="form-input" />
          </div>
        </div>

        {/* Ficha técnica do cálculo — estilo da marca */}
        <div className="ficha-tecnica text-sm flex flex-col gap-1.5">
          <div className="flex justify-between">
            <span className="text-secondary">CUSTO FILAMENTO ({g || 0}G)</span>
            <span className="text-cyan">{brl(custoFilamento)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-secondary">CUSTO TEMPO ({h || 0}H)</span>
            <span className="text-cyan">{brl(custoTempo)}</span>
          </div>
          <div className="flex justify-between border-t border-border pt-1.5 mt-0.5">
            <span className="text-secondary">CUSTO TOTAL</span>
            <span className="text-primary">{brl(custoTotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-secondary">LUCRO ({m || 0}%)</span>
            <span style={{ color: "var(--color-success)" }}>{brl(lucro)}</span>
          </div>
        </div>

        {/* Preço final em destaque */}
        <div className="mt-5 flex items-center justify-between p-4 rounded-xl border"
          style={{ backgroundColor: "var(--color-accent-muted)", borderColor: "var(--color-accent-border)" }}>
          <span className="mono-label">PREÇO SUGERIDO</span>
          <span className="font-mono-tech text-2xl font-bold" style={{ color: "var(--color-accent)" }}>
            {brl(precoFinal)}
          </span>
        </div>
      </div>

      {/* ── VALORES BASE (configuráveis) ────────────────────────── */}
      <div className="surface p-6">
        <div className="flex items-center gap-2 mb-2">
          <Settings className="w-4 h-4 text-secondary" />
          <h3 className="font-display font-bold text-primary text-sm">Valores base</h3>
        </div>
        <p className="text-xs text-secondary mb-5">
          Configure aqui os custos da sua operação. Eles alimentam a calculadora acima.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
          <div>
            <label className="form-label">Preço do kg de filamento (R$)</label>
            <input type="number" min="0" value={base.preco_kg}
              onChange={(e) => setBase({ ...base, preco_kg: Number(e.target.value) })}
              className="form-input" />
            <p className="text-[10px] text-muted mt-1">Quanto você paga por 1kg de filamento</p>
          </div>
          <div>
            <label className="form-label">Valor por hora (R$)</label>
            <input type="number" min="0" step="0.5" value={base.valor_hora}
              onChange={(e) => setBase({ ...base, valor_hora: Number(e.target.value) })}
              className="form-input" />
            <p className="text-[10px] text-muted mt-1">Energia + desgaste + seu tempo, por hora</p>
          </div>
          <div>
            <label className="form-label">Margem padrão (%)</label>
            <input type="number" min="0" value={base.margem}
              onChange={(e) => setBase({ ...base, margem: Number(e.target.value) })}
              className="form-input" />
            <p className="text-[10px] text-muted mt-1">Sua margem de lucro habitual</p>
          </div>
        </div>

        <button onClick={salvarBase} disabled={salvandoBase}
          className="btn-primary disabled:opacity-50">
          {salvandoBase ? <Loader2 className="w-4 h-4 animate-spin" />
            : baseSalva ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          {baseSalva ? "Salvo!" : "Salvar valores base"}
        </button>
      </div>

      {/* Dica */}
      <div className="ficha-tecnica text-xs text-secondary">
        <strong className="text-cyan">DICA:</strong> o peso e o tempo aparecem no seu
        software de fatiamento (Cura, PrusaSlicer, Bambu Studio) antes de imprimir.
        Copie de lá para calcular o preço certo.
      </div>
    </div>
  );
}
