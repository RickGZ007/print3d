# 🖨️ Studio GC 3D — Portfólio de Impressão 3D

Site de portfólio com painel administrativo, construído com React + Firebase.
Banco que nunca dorme, tema claro/escuro, 100% gratuito.

---

## 🛠️ Tecnologias

- React 18 + Vite + React Router
- Tailwind CSS (tokens de design globais)
- Firebase Firestore (banco)
- Firebase Auth (login admin)
- Firebase Hosting (deploy)

---

## 🚀 Rodar localmente

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar credenciais
Renomeie `.env.example` para `.env` e preencha com as credenciais do seu
projeto Firebase (Console → Configurações do projeto → Seus apps).

### 3. Rodar
```bash
npm run dev
```
Acesse `http://localhost:5173`

---

## 🔐 Painel Admin

- URL: `/admin/login`
- Login: email e senha criados no Firebase Authentication

Abas disponíveis:
- **Projetos** — cadastrar, editar e excluir projetos
- **Categorias** — criar categorias com cor personalizada
- **Materiais** — cadastrar materiais e ativar/desativar
- **Cores / Filamentos** — marcar cores em estoque
- **Sobre Nós** — editar o texto da seção

---

## ☁️ Deploy no Firebase Hosting

### Primeira vez — instalar o CLI
```bash
npm install -g firebase-tools
firebase login
```

### Deploy
```bash
npm run build
firebase deploy --only hosting
```

No fim aparece a URL: `https://studio-gc-3d.web.app`

### Atualizações futuras
```bash
npm run build
firebase deploy --only hosting
```

---

## 🖼️ Imagens dos projetos

As imagens usam links do Google Drive. Ao compartilhar no Drive,
escolha "Qualquer pessoa com o link". O sistema converte automaticamente
para exibição.

---

## 🎨 Personalizar cores

Edite `src/index.css` — as variáveis `--color-*` no topo controlam
todo o tema (claro e escuro).

---

## 📁 Estrutura

```
src/
├── lib/firebase.js              → conexão Firebase
├── services/
│   ├── api.js                   → CRUD (projetos, cores, materiais, categorias, config)
│   └── imageUtils.js            → conversor de links do Google Drive
├── context/
│   ├── AuthContext.jsx          → autenticação
│   └── ThemeContext.jsx         → tema claro/escuro
├── components/
│   ├── Navbar.jsx               → com botão de tema
│   ├── ProjectCard.jsx
│   ├── ProjectForm.jsx
│   ├── ProtectedRoute.jsx
│   └── admin/
│       ├── AdminSidebar.jsx
│       ├── CategoriasAdmin.jsx
│       ├── MateriaisAdmin.jsx
│       ├── MaterialsManager.jsx
│       └── SobreNosManager.jsx
├── pages/
│   ├── LandingPage.jsx          → site público
│   ├── LoginPage.jsx
│   └── AdminDashboard.jsx
├── data/mockData.js             → materiais/nomes estáticos
└── index.css                    → tokens de cor globais
```

---

## 💰 Custo

| Serviço | Custo |
|---|---|
| Firebase (banco + auth + hosting) | R$ 0 |
| Google Drive (imagens) | R$ 0 |
| **Total** | **R$ 0/mês** |
