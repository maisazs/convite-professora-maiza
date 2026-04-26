# Convite Professora Maiza — Deploy da Formatura

Site estático criado para convidar a Professora Maiza para ser patrona da turma.

## Arquivos

- `index.html` — estrutura, textos do site, lista dos alunos e informações da colação.
- `styles.css` — aparência visual, cores, fontes, responsividade e animações.
- `script.js` — loading animado, botão "Não" fugindo e confetes.
- `README.md` — instruções rápidas.

## Como abrir

Basta abrir o arquivo `index.html` no navegador.

## Onde editar os textos

A maior parte dos textos está no `index.html`.

Procure por:

- `Professora Maiza`
- `Sistemas de Informação`
- `Engenharia de Software`
- `Assinaturas do convite`
- `Colação de Grau`
- `09/08/2026`
- `Teatro João Paulo II`
- `Professora Maiza, você aceita ser a patrona da nossa turma?`

## Onde editar as cores

No `styles.css`, altere as variáveis dentro de `:root`.

Principais:

```css
--bg: #070a12;
--primary: #8b5cf6;
--primary-2: #22c55e;
--primary-3: #38bdf8;
--danger: #ff4d6d;
```

## Onde editar o loading

No `script.js`, altere a lista:

```js
const terminalLines = [
  "inicializando convite especial...",
  ...
];
```

## Onde editar as frases do botão "Não"

No `script.js`, altere:

```js
const noButtonTexts = [
  "Não",
  "Tem certeza?",
  ...
];
```

## Publicação rápida

Você pode publicar no Vercel, Netlify ou GitHub Pages.

Como é HTML/CSS/JS puro, não precisa instalar nada.
