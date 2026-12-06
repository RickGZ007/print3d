// ─────────────────────────────────────────────────────────────────────────────
// src/data/produtos.js
// Produtos fixos, cadastrados direto no código (fotos do Instagram da loja).
// Aparecem na seção de produtos junto com o que vier do painel admin.
//
// Para adicionar um produto: coloque a foto em src/assets/produtos/,
// importe aqui em cima e acrescente um item na lista.
// Para tirar um produto: apague o item da lista.
// ─────────────────────────────────────────────────────────────────────────────
import kitNatalRosa    from "../assets/produtos/kit-natal-rosa.jpg";
import papaiNoelMesa   from "../assets/produtos/papai-noel-mesa.jpg";
import renasTrenoNoel  from "../assets/produtos/renas-treno-noel.jpg";
import presepioArco    from "../assets/produtos/presepio-arco.jpg";
import rodaGigante     from "../assets/produtos/roda-gigante-doces.jpg";
import renasTrico      from "../assets/produtos/renas-trico.jpg";
import santinhaRosas   from "../assets/produtos/santinha-rosas.jpg";
import fazendinha      from "../assets/produtos/fazendinha.jpg";
import chifresGarras   from "../assets/produtos/chifres-garras-cosplay.jpg";
import topoBolo        from "../assets/produtos/topo-bolo-personalizado.jpg";
import suporteControles from "../assets/produtos/suporte-controles.jpg";
import coelhoPortaOvo  from "../assets/produtos/coelho-porta-ovo.jpg";
import luminariaNS     from "../assets/produtos/luminaria-nossa-senhora.jpg";
import ovelhaPapel     from "../assets/produtos/ovelha-porta-papel.jpg";
import suporteCuia     from "../assets/produtos/suporte-cuia-chimarrao.jpg";
import novelo          from "../assets/produtos/novelo-personalizado.jpg";
import topoBoloCirco   from "../assets/produtos/topo-bolo-circo.jpg";

const post =(codigo) => `https://www.instagram.com/camiimpressoes3d/p/${codigo}/`;

export const PRODUTOS = [
  {
    id: "fixo-kit-natal-rosa",
    titulo: "Kit Natal Rosa",
    categoria: "Natal",
    material: "PLA",
    finalidade: "Pinguim, Papai Noel, trenó, árvore e corações para decorar o Natal.",
    imagem: kitNatalRosa,
    link_instagram: post("DgWgkkxEXPn"),
  },
  {
    id: "fixo-papai-noel-mesa",
    titulo: "Papai Noel de mesa",
    categoria: "Natal",
    material: "PLA",
    finalidade: "Enfeite de mesa para a ceia e a decoração de Natal.",
    imagem: papaiNoelMesa,
    link_instagram: post("DgEG-tpt5LV"),
  },
  {
    id: "fixo-renas-treno-noel",
    titulo: "Renas, trenó com Papai Noel e árvore",
    categoria: "Natal",
    material: "PLA",
    finalidade: "Conjunto natalino para enfeitar a casa ou presentear.",
    imagem: renasTrenoNoel,
    link_instagram: post("Df6OLRqlPKr"),
  },
  {
    id: "fixo-presepio-arco",
    titulo: "Presépio com arco e estrela",
    categoria: "Natal",
    material: "PLA",
    finalidade: "Presépio completo com base, para a decoração de Natal.",
    imagem: presepioArco,
    link_instagram: post("Df6JmHdFA87"),
  },
  {
    id: "fixo-renas-trico",
    titulo: "Renas efeito tricô",
    categoria: "Natal",
    material: "PLA",
    finalidade: "Dupla de renas decorativas com textura de tricô.",
    imagem: renasTrico,
    link_instagram: post("DfGQnuVNh-p"),
  },
  {
    id: "fixo-roda-gigante-doces",
    titulo: "Roda-gigante porta-doces",
    categoria: "Festas",
    material: "PLA",
    finalidade: "Suporte para docinhos em mesas de festa e aniversários.",
    imagem: rodaGigante,
    link_instagram: post("DfjYiKyFQ-d"),
  },
  {
    id: "fixo-fazendinha",
    titulo: "Fazendinha com celeiro e bichinhos",
    categoria: "Infantil",
    material: "PLA",
    finalidade: "Celeiro, animais e árvores para brincar ou decorar festa infantil.",
    imagem: fazendinha,
    link_instagram: post("DeawJu1kSx2"),
  },
  {
    // Foto com pessoa: uso autorizado (filha da proprietária)
    id: "fixo-chifres-garras-cosplay",
    titulo: "Chifres e garras para cosplay",
    categoria: "Cosplay",
    material: "PLA",
    finalidade: "Acessórios para fantasia, cosplay e ensaios fotográficos.",
    imagem: chifresGarras,
    link_instagram: post("De6KO8IkWOY"),
  },
  {
    id: "fixo-santinha-rosas",
    titulo: "Santinha sentada com rosas",
    categoria: "Religioso",
    material: "PLA",
    finalidade: "Imagem para prateleira, senta na beirada do móvel.",
    imagem: santinhaRosas,
    link_instagram: post("DepMtd8FDXp"),
  },
  // ── Fotos enviadas direto (sem link de post: o botão abre o perfil) ────────
  {
    id: "fixo-luminaria-nossa-senhora",
    titulo: "Luminária Nossa Senhora",
    categoria: "Religioso",
    material: "PLA",
    finalidade: "Imagem que acende por dentro, para oratório, quarto ou presente.",
    imagem: luminariaNS,
  },
  {
    id: "fixo-topo-bolo-personalizado",
    titulo: "Topo de bolo personalizado",
    categoria: "Festas",
    material: "PLA",
    finalidade: "Peças feitas sob medida para o tema do aniversário.",
    imagem: topoBolo,
  },
  {
    id: "fixo-topo-bolo-circo",
    titulo: "Topo de bolo tema circo",
    categoria: "Festas",
    material: "PLA",
    finalidade: "Tenda, número e personagens de circo para decorar o bolo.",
    imagem: topoBoloCirco,
    link_instagram: post("DeVwPbsgEc9"),
  },
  {
    id: "fixo-novelo-personalizado",
    titulo: "Novelo decorativo com nome personalizado",
    categoria: "Personalizados",
    material: "PLA",
    finalidade: "Peça com o nome do seu ateliê ou da sua marca, para decorar ou presentear.",
    imagem: novelo,
  },
  {
    id: "fixo-coelho-porta-ovo",
    titulo: "Coelho porta-ovo de Páscoa",
    categoria: "Páscoa",
    material: "PLA",
    finalidade: "Coelhinho com pratinho para ovo ou bombom, lembrança de Páscoa.",
    imagem: coelhoPortaOvo,
  },
  {
    id: "fixo-suporte-cuia-chimarrao",
    titulo: "Suporte para cuia de chimarrão",
    categoria: "Utilidades",
    material: "PLA",
    finalidade: "Apoio em forma de tronco com base de folha para escorrer a cuia.",
    imagem: suporteCuia,
  },
  {
    id: "fixo-suporte-controles",
    titulo: "Suporte para controles remotos",
    categoria: "Utilidades",
    material: "PLA",
    finalidade: "Organiza os controles da TV, do som e do ar em um só lugar.",
    imagem: suporteControles,
  },
  {
    id: "fixo-ovelha-porta-papel",
    titulo: "Ovelha porta-papel higiênico",
    categoria: "Utilidades",
    material: "PLA",
    finalidade: "Suporte divertido para rolo de papel, no banheiro ou lavabo.",
    imagem: ovelhaPapel,
  },
];
