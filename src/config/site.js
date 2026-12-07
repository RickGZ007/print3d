// ─────────────────────────────────────────────────────────────────────────────
// src/config/site.js
// Configurações centrais do site — edite tudo aqui num lugar só.
// ─────────────────────────────────────────────────────────────────────────────

// ── LOJA ──────────────────────────────────────────────────────────────────────
// O botão "Loja" do menu foi retirado: os pedidos são feitos pelo WhatsApp e
// pelo Instagram. Cada produto ainda pode ter o seu próprio link de loja,
// preenchido no painel admin (campo "Link da Loja").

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
  site:        "https://cami-impressoes-3d.web.app",
  instagram:   "https://www.instagram.com/camiimpressoes3d/",
  whatsapp:    "5541997993826",
};

// ── CONTATOS DA CAMI (botões dos produtos, do topo e da seção Contato) ───────
export const LINK_INSTAGRAM = "https://www.instagram.com/camiimpressoes3d/";
// Mesmo link de WhatsApp que está na bio do Instagram da loja
export const LINK_WHATSAPP  = "https://wa.me/message/J62JBYKG763KB1";
