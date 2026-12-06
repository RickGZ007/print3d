import { Target, ShoppingBag, Layers, MessageCircle, Instagram } from "lucide-react";
import { resolveImageUrl } from "../services/imageUtils";
import { LINK_WHATSAPP } from "../config/site";

const BADGE = {
  Industrial:   "bg-badge-industrial-bg  text-badge-industrial-text",
  Decoração:    "bg-badge-decoration-bg  text-badge-decoration-text",
  Prototipagem: "bg-badge-prototype-bg   text-badge-prototype-text",
  Medicina:     "bg-badge-medicine-bg    text-badge-medicine-text",
  Educação:     "bg-badge-education-bg   text-badge-education-text",
};

export default function ProjectCard({ projeto, corCategoria }) {
  const imagemUrl = resolveImageUrl(projeto.imagem);
  const estiloBadge = corCategoria
    ? { backgroundColor: corCategoria + "22", color: corCategoria }
    : null;

  const temLoja = projeto.link_loja && projeto.link_loja.trim() !== "";

  return (
    <article className="project-card group">
      <div className="relative overflow-hidden aspect-[4/3] bg-surface2">
        <img
          src={imagemUrl}
          alt={`${projeto.titulo} — impressão 3D em ${projeto.material || "PLA"} · Cami Impressões 3D Curitiba`}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Colchetes de HUD nos cantos — assinatura da marca */}
        <span className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 opacity-40 group-hover:opacity-80 transition-opacity" style={{ borderColor: "var(--color-cyan)" }} />
        <span className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 opacity-40 group-hover:opacity-80 transition-opacity" style={{ borderColor: "var(--color-cyan)" }} />
        <span className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 opacity-40 group-hover:opacity-80 transition-opacity" style={{ borderColor: "var(--color-cyan)" }} />
        <span className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 opacity-40 group-hover:opacity-80 transition-opacity" style={{ borderColor: "var(--color-cyan)" }} />
        <span
          className={`absolute top-3 left-1/2 -translate-x-1/2 mono-label px-2 py-1 rounded-md ${estiloBadge ? "" : BADGE[projeto.categoria] || "bg-surface2 text-secondary"}`}
          style={estiloBadge || undefined}
        >
          {projeto.categoria}
        </span>
      </div>
      <div className="p-5 flex flex-col gap-3 flex-1">
        <h3 className="text-primary font-display font-bold text-lg leading-tight group-hover:text-accent transition-colors">
          {projeto.titulo}
        </h3>

        {/* Ficha técnica — material em mono */}
        <div className="ficha-tecnica text-xs flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "var(--color-cyan)" }} />
          <span className="text-cyan">{(projeto.material || "PLA").toUpperCase()}</span>
        </div>

        <div className="flex items-start gap-2 text-sm text-secondary">
          <Target className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
          <span className="line-clamp-2">{projeto.finalidade}</span>
        </div>

        {/* Preço — só aparece se cadastrado */}
        {projeto.preco && Number(projeto.preco) > 0 && (
          <p className="font-mono-tech text-lg font-bold" style={{ color: "var(--color-cyan)" }}>
            {Number(projeto.preco).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
          </p>
        )}

        {temLoja ? (
          <a
            href={projeto.link_loja}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary justify-center mt-2 text-sm"
          >
            <ShoppingBag className="w-4 h-4" /> Comprar
          </a>
        ) : (
          /* Sem loja ligada: o pedido é feito pelos contatos da Cami */
          <div className="flex flex-col gap-2 mt-auto pt-2">
            <a
              href={LINK_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary justify-center text-sm"
            >
              <MessageCircle className="w-4 h-4" /> Pedir orçamento pelo WhatsApp
            </a>
            {projeto.link_instagram && (
              <a
                href={projeto.link_instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary justify-center text-sm"
            >
              <Instagram className="w-4 h-4" /> Ver no Instagram
            </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
