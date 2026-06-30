# 🎮 PokéBuscador — Projeto Acadêmico de Engenharia React

> Aplicação React moderna para busca de Pokémons via PokéAPI, construída com
> Vite, Tailwind CSS e os princípios de Clean Code e Engenharia de Componentes.

---

## 📋 Índice

1. [Guia de Inicialização Rápida](#1-guia-de-inicialização-rápida)
2. [Registro de Alterações em Relação ao Boilerplate](#2-registro-de-alterações-em-relação-ao-boilerplate)
3. [Justificativa Técnica e Arquitetural](#3-justificativa-técnica-e-arquitetural)
4. [Estrutura de Diretórios](#4-estrutura-de-diretórios)
5. [Mapeamento do Payload da API](#5-mapeamento-do-payload-da-api)

---

## 1. Guia de Inicialização Rápida

### Pré-requisitos
- [Node.js](https://nodejs.org) versão `18.x` ou superior
- NPM versão `9.x` ou superior

### Passo a Passo

```bash
# 1. Clone ou acesse a pasta do projeto
cd buscador-pokeapi

# 2. Instale todas as dependências listadas no package.json
npm install

# 3. Inicie o servidor de desenvolvimento com Hot Module Replacement (HMR)
npm run dev
```

Após executar `npm run dev`, o terminal exibirá algo como:

```
  VITE v5.x.x  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

Acesse `http://localhost:5173` no seu navegador. A aplicação estará rodando com **Hot Reload** — qualquer alteração no código será refletida automaticamente sem precisar recarregar a página.

### Build de Produção

```bash
# Gera os arquivos otimizados na pasta /dist
npm run build

# Visualiza localmente o build de produção
npm run preview
```

---

## 2. Registro de Alterações em Relação ao Boilerplate

### O que foi **removido** do boilerplate padrão do Vite

| Arquivo/Item Removido | Motivo |
|---|---|
| `src/App.css` | Substituído pelo sistema de utilitários do Tailwind CSS |
| `src/assets/react.svg` | Ativo não utilizado no projeto |
| `public/vite.svg` | Substituído pelo ícone customizado |
| Todo o conteúdo de `src/App.jsx` | Reescrito do zero (Clean Slate) |
| Todo o conteúdo de `src/index.css` | Reescrito com as diretivas do Tailwind |

### O que foi **adicionado**

| Arquivo | Descrição |
|---|---|
| `tailwind.config.js` | Configuração do Tailwind com tema customizado (paleta Pokémon, fontes, animações) |
| `postcss.config.js` | Configuração do PostCSS, necessária para processar o Tailwind |
| `src/components/Buscador.jsx` | Componente de formulário controlado (SRP: input + submit) |
| `src/components/GridResultados.jsx` | Componente orquestrador de lista (SRP: layout + iteração) |
| `src/components/CartaoEntidade.jsx` | Componente atômico de card (SRP: apresentação visual de um item) |

### Dependências instaladas

```bash
# Dependências de desenvolvimento do Tailwind CSS
npm install -D tailwindcss postcss autoprefixer

# Inicialização dos arquivos de configuração (já incluídos no projeto)
npx tailwindcss init -p
```

---

## 3. Justificativa Técnica e Arquitetural

### 3.1 Por que o estado (`useState`) está no `App.jsx` e não nos componentes filhos?

**Princípio: Single Source of Truth (Fonte Única da Verdade)**

O estado `pokemons`, `loading` e `erro` precisam ser acessados por dois componentes distintos: `GridResultados` (para exibir dados) e `Buscador` (para o estado do botão). Em React, o dado sempre deve residir no **ancestral comum mais próximo** entre todos os componentes que precisam dele — neste caso, `App.jsx`.

Colocar estado em componentes filhos criaria **estado duplicado** (duas variáveis diferentes representando a mesma verdade) ou exigiria mecanismos complexos de sincronização. O fluxo unidirecional (`App → filho via props`) é previsível e rastreável.

```
App.jsx (estado aqui)
  ├── Buscador.jsx  ← recebe `loading` via props
  └── GridResultados.jsx ← recebe `pokemons`, `loading`, `erro` via props
```

---

### 3.2 Por que usamos `e.preventDefault()` no `handleSubmit`?

Formulários HTML têm um comportamento padrão herdado do HTML 1.x: ao serem submetidos, enviam os dados para um servidor e recarregam a página. Em uma SPA (Single Page Application), este comportamento é indesejado — ele destruiria o estado em memória do React e recarregaria a aplicação inteira.

`e.preventDefault()` cancela este comportamento padrão do navegador, entregando o controle total do evento ao React.

```javascript
const handleSubmit = (e) => {
  e.preventDefault() // ← cancela o POST/GET nativo do form
  onBuscar(termoBusca) // ← nossa lógica assíncrona assume o controle
}
```

---

### 3.3 Por que a prop `key` é mandatória ao renderizar listas?

Ao chamar `pokemons.map(p => <CartaoEntidade ... />)`, o React precisa saber — em cada re-renderização — se um item foi **adicionado**, **removido** ou **reordenado** na lista. Sem a prop `key`, ele teria que re-renderizar toda a lista do zero a cada mudança, o que é custoso.

Com `key={pokemon.id}`:
- O React identifica cada elemento pelo seu ID estável.
- Se apenas um item mudar, somente aquele elemento é atualizado na DOM real.
- Evita bugs visuais como animações aplicadas ao elemento errado.

**Por que `key={index}` é um anti-padrão?**

O índice do array (`0, 1, 2...`) muda quando itens são removidos ou reordenados. Se o item de índice `0` for removido, o React acredita que o item `0` ainda existe (mas agora é o que era o `1`), causando re-renders incorretos e potenciais vazamentos de estado.

```jsx
// ❌ ERRADO — índice é instável
pokemons.map((p, index) => <CartaoEntidade key={index} ... />)

// ✅ CORRETO — ID da API é único e estável
pokemons.map((p) => <CartaoEntidade key={p.id} ... />)
```

---

### 3.4 Por que dividimos o código usando o Princípio da Responsabilidade Única (SRP)?

O SRP (do inglês: *Single Responsibility Principle*) afirma que **uma classe/módulo/componente deve ter apenas um motivo para mudar**.

| Componente | Motivo para mudar |
|---|---|
| `App.jsx` | A lógica de orquestração de estado muda |
| `Buscador.jsx` | A UI ou validação do formulário muda |
| `GridResultados.jsx` | O layout da grade ou a lógica de estados da UI muda |
| `CartaoEntidade.jsx` | O design visual de um card individual muda |

**Benefício prático:** Se o designer pedir para mudar o visual do card, você edita apenas `CartaoEntidade.jsx` com zero risco de quebrar o formulário ou a lógica de busca. Os componentes são **independentes** e **substituíveis**.

---

### 3.5 Por que usamos `Promise.all` para buscar detalhes?

A PokéAPI retorna apenas nome e URL na rota de listagem. Para obter os detalhes de 12 pokémons, temos duas opções:

```javascript
// ❌ SEQUENCIAL — cada fetch espera o anterior: 12 × ~150ms = ~1800ms
for (const p of dados.results) {
  const detalhes = await fetch(p.url).then(r => r.json())
}

// ✅ PARALELO com Promise.all — todos os fetches disparam ao mesmo tempo: ~150ms
const detalhes = await Promise.all(
  dados.results.map(p => fetch(p.url).then(r => r.json()))
)
```

`Promise.all` resolve quando **todas** as promises são resolvidas, ou rejeita imediatamente se **qualquer uma** falhar — comportamento ideal para uma operação em lote onde todos os itens são igualmente necessários.

---

## 4. Estrutura de Diretórios

```
buscador-pokeapi/
├── index.html              # Entry point HTML (referencia /src/main.jsx)
├── package.json            # Metadados, scripts e dependências
├── vite.config.js          # Configuração do bundler Vite
├── tailwind.config.js      # Tema, paleta e animações customizadas
├── postcss.config.js       # Pipeline de transformação CSS
└── src/
    ├── main.jsx            # Monta <App /> no DOM (#root)
    ├── index.css           # Diretivas Tailwind + import de fontes
    ├── App.jsx             # Orquestrador central de estado
    └── components/
        ├── Buscador.jsx        # Formulário controlado
        ├── GridResultados.jsx  # Layout da grade + iteração de lista
        └── CartaoEntidade.jsx  # Card atômico de um Pokémon
```

---

## 5. Mapeamento do Payload da API

**Endpoint de listagem:** `GET https://pokeapi.co/api/v2/pokemon?limit=12`

```json
{
  "results": [
    { "name": "bulbasaur", "url": "https://pokeapi.co/api/v2/pokemon/1/" }
  ]
}
```

**Endpoint de detalhes:** `GET https://pokeapi.co/api/v2/pokemon/{name}`

```json
{
  "id": 25,
  "name": "pikachu",
  "sprites": {
    "front_default": "https://...",
    "other": {
      "dream_world": { "front_default": "https://..." },
      "official-artwork": { "front_default": "https://..." }
    }
  },
  "types": [
    { "slot": 1, "type": { "name": "electric", "url": "..." } }
  ],
  "stats": [
    { "base_stat": 35, "effort": 0, "stat": { "name": "hp" } },
    { "base_stat": 55, "effort": 0, "stat": { "name": "attack" } }
  ]
}
```

**Campos utilizados neste projeto:**

| Campo | Uso |
|---|---|
| `id` | Chave única para prop `key` e exibição do número |
| `name` | Nome exibido no card |
| `sprites.other.dream_world.front_default` | Imagem principal (alta qualidade) |
| `sprites.front_default` | Fallback da imagem |
| `types[].type.name` | Badges de tipo com cores |
| `stats[].base_stat` + `stats[].stat.name` | Barras de atributos |

---

*Projeto acadêmico — Engenharia de Qualidade e Casos de Teste · CLIENT-MANAGER v2.0*
