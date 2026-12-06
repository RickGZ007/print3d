// ─────────────────────────────────────────────────────────────────────────────
// src/config/site.js
// Configurações centrais do site — edite tudo aqui num lugar só.
// ─────────────────────────────────────────────────────────────────────────────

// ── LOJA ──────────────────────────────────────────────────────────────────────
// Link da loja (atualmente Shopee). Se um dia trocar de plataforma,
// muda só aqui e todos os botões "Loja" apontam pro novo lugar.
export const LINK_LOJA = "https://shopee.com.br/SUA_LOJA";

// Link do painel de vendas (Shopee Seller Center) — usado no admin
export const LINK_SELLER_CENTER = "https://seller.shopee.com.br";

// ── DADOS DA EMPRESA (usados no SEO / Schema) ────────────────────────────────
export const EMPRESA = {
  nome:        "Cami Impressões 3D",
  descricao:   "Impressão 3D de alta precisão para indústria, prototipagem, decoração, chaveiros e brindes personalizados.",
  telefone:    "+5541997993826",
  email:       "contato@camiimpressoes3d.com",
  cidade:      "Curitiba",        // ajuste para a cidade real
  estado:      "PR",              // ajuste para o estado real
  pais:        "BR",
  site:        "https://studio-gc-3d.web.app",  // ajuste apos o deploy
  instagram:   "https://www.instagram.com/camiimpressoes3d/",
  whatsapp:    "5541997993826",
};

// ── CONTATOS DA CAMI (botões dos produtos, do topo e da seção Contato) ───────
export const LINK_INSTAGRAM = "https://www.instagram.com/camiimpressoes3d/";
// Mesmo link de WhatsApp que está na bio do Instagram da loja
export const LINK_WHATSAPP  = "https://wa.me/message/J62JBYKG763KB1";
