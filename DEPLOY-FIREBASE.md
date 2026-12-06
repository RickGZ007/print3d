# 🔥 Deploy do Studio GC 3D no Firebase Hosting

## Pré-requisitos (uma vez só)

Instale o Firebase CLI globalmente:
```bash
npm install -g firebase-tools
```

Faça login na sua conta Google:
```bash
firebase login
```

---

## PASSO A PASSO DO DEPLOY

### 1. Popular o banco (só na primeira vez)

Rode o projeto local:
```bash
npm install
npm run dev
```

- Acesse `http://localhost:5173/admin/login` e entre com seu usuário
- Depois acesse `http://localhost:5173/seed`
- Clique em **"Popular banco agora"**
- Aguarde a mensagem de sucesso

Isso cria as 12 cores, 3 materiais e os textos do "Sobre Nós" no Firestore.

> Depois de rodar o seed, você pode apagar o arquivo `src/pages/SeedPage.jsx`
> e remover a linha `/seed` do `src/App.jsx` (opcional, por segurança).

---

### 2. Gerar o build de produção

```bash
npm run build
```

Isso cria a pasta `dist/` com o site pronto.

---

### 3. Fazer deploy no Firebase Hosting

```bash
firebase deploy --only hosting
```

No fim aparece a URL do seu site, algo como:
```
Hosting URL: https://studio-gc-3d.web.app
```

Pronto! Site no ar, com banco que nunca dorme.

---

## Atualizações futuras

Sempre que mudar algo no código:
```bash
npm run build
firebase deploy --only hosting
```

---

## Configuração das variáveis de ambiente

O arquivo `.env` já está preenchido com suas credenciais do Firebase.
Como a apiKey do Firebase pode ser pública (não é secreta), o build
funciona direto. As credenciais são embutidas no `dist/` no momento do build.

---

## Estrutura das coleções no Firestore

```
projects       → projetos do portfólio
filaments      → cores de filamento (campo: em_estoque, ordem)
materials      → materiais (campo: ativo, created_at)
site_config    → textos editáveis (docs: sobre_titulo, sobre_texto)
```

---

## Login do admin

- URL: `https://studio-gc-3d.web.app/admin/login`
- Use o email e senha que você criou no Firebase Authentication

---

## Tema claro/escuro

O botão sol/lua na navbar alterna o tema. A preferência fica salva
no navegador do visitante (localStorage).
