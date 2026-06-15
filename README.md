# ARCH STUDIO

Site institucional de um estudio de arquitetura. Estetica minimalista e
editorial, inspirada em portfolios de arquitetos contemporaneos: muito espaco
em branco, layout assimetrico, tipografia serifada de display e contencao no
uso de cor.

## Stack

- React + Vite + TypeScript
- Tailwind CSS + componentes no padrao shadcn/ui
- React Router (todas as rotas)
- react-hook-form + zod (formulario de contato)
- sonner (toasts)
- IntersectionObserver para os reveals ao rolar a pagina

## Como rodar

```bash
npm install
npm run dev
```

Acesse o endereco indicado no terminal (por padrao http://localhost:5173).

Para gerar a build de producao:

```bash
npm run build
npm run preview
```

## Rotas

| Rota                 | Pagina                       |
| -------------------- | ---------------------------- |
| `/`                  | Home                         |
| `/sobre`             | Sobre o estudio              |
| `/projetos`          | Portfolio com filtro         |
| `/projetos/:slug`    | Detalhe do projeto           |
| `/servicos`          | Servicos                     |
| `/blog`              | Lista de notas               |
| `/blog/:slug`        | Post                         |
| `/contato`           | Contato com formulario       |

## Onde trocar imagens e conteudo

Tudo que e editavel esta concentrado em `src/data`:

- `src/data/images.ts` — URLs de todas as imagens. Hoje sao placeholders do
  Unsplash; troque pelos seus arquivos (URLs ou imports de `src/assets`).
- `src/data/projetos.ts` — projetos do portfolio (slug, nome, categoria, ano,
  local, area, cliente, descricao, capa e galeria).
- `src/data/posts.ts` — posts do blog.
- `src/data/servicos.ts` — lista de servicos.
- `src/data/premios.ts` — premios e clientes.
- `src/data/site.ts` — nome, posicionamento, contato, redes, links de
  navegacao e equipe.

## Paleta (tokens)

Definida em `tailwind.config.js` e espelhada em CSS variables em
`src/index.css`:

| Token   | Cor       | Uso                                  |
| ------- | --------- | ------------------------------------ |
| `paper` | `#F5F3EF` | fundo padrao (off-white)             |
| `ink`   | `#1A1A1A` | texto (preto fosco)                  |
| `sand`  | `#D9CFC1` | divisores e detalhes (bege)          |
| `stone` | `#8A8580` | legendas e textos secundarios        |
| `clay`  | `#6E5C4E` | acento terroso (links em hover)      |

## Formulario de contato

O envio e simulado (`console.log` + toast de sucesso) em
`src/pages/Contato.tsx`. O ponto exato para plugar uma API real esta comentado
dentro da funcao `onSubmit`.

## Fontes

Carregadas via Google Fonts em `index.html`: Cormorant Garamond (display
serifada) e Inter (corpo e navegacao).
