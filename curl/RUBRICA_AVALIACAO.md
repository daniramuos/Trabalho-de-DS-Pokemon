# 📊 Rubrica de Avaliação — Buscador de Entidades com React

> **Destinatário:** Professor(a) Avaliador(a)  
> **Pontuação Total:** 60 pontos (6 critérios × 10 pontos cada)  
> **Conversão para nota:** `(Total de Pontos / 60) × 10`

---

## Critério 1 — Arquitetura e Separação de Responsabilidades (SRP)

**Peso: 10 pontos**

Avalia se o aluno aplicou o Princípio da Responsabilidade Única na divisão dos componentes, garantindo que cada módulo tenha apenas um motivo para mudar.

| Nível | Pontos | Descrição |
|---|---|---|
| **Insuficiente** | 0 – 2 | Toda a lógica (fetch, formulário e renderização de cards) está em um único arquivo (`App.jsx` ou similar). Nenhuma modularização realizada. |
| **Regular** | 3 – 5 | Há alguma separação em arquivos, mas os componentes violam o SRP. Ex: `Buscador.jsx` faz fetch; `CartaoEntidade.jsx` gerencia estado global; componentes com responsabilidades mescladas. |
| **Bom** | 6 – 8 | Os 4 componentes obrigatórios existem e estão corretamente separados. Pode haver pequenas violações de SRP (ex: lógica de formatação de dados em `CartaoEntidade` que deveria estar em `App`). |
| **Excelente** | 9 – 10 | Separação perfeita: `App` orquestra estado, `Buscador` gerencia apenas o formulário, `GridResultados` apenas o layout/iteração, `CartaoEntidade` apenas a apresentação visual. Cada componente tem exatamente um motivo para mudar. Código limpo, sem repetição (DRY). |

**Evidências a verificar:**
- [ ] Arquivo `src/components/Buscador.jsx` existe e **não contém** lógica de fetch
- [ ] Arquivo `src/components/GridResultados.jsx` existe e **não contém** JSX de detalhes de card
- [ ] Arquivo `src/components/CartaoEntidade.jsx` existe e **não contém** `useState` de estado global
- [ ] `App.jsx` **não contém** JSX de formulário ou detalhes visuais de card

---

## Critério 2 — Gestão de Estado, Imutabilidade e Componentes Controlados

**Peso: 10 pontos**

Avalia o uso correto de `useState`, a imutabilidade do estado, o padrão de componentes controlados e o fluxo unidirecional de dados.

| Nível | Pontos | Descrição |
|---|---|---|
| **Insuficiente** | 0 – 2 | O estado é gerenciado com variáveis JavaScript simples (`let`, `var`) fora do React. O formulário não é controlado (sem `value` + `onChange`). Mutations diretas no estado (`array.push()`, `objeto.propriedade = x`). |
| **Regular** | 3 – 5 | `useState` é usado, mas de forma inconsistente. O formulário pode ter `onChange` sem `value` (uncontrolled warning no console). Estado colocado no filho quando deveria estar no pai (prop drilling invertido). |
| **Bom** | 6 – 8 | `useState` corretamente utilizado. Formulário controlado com `value` + `onChange`. Estado no ancestral comum correto. Pode ter estado redundante ou inicializado incorretamente. |
| **Excelente** | 9 – 10 | Estado centralizado no `App.jsx` (SSOT). Todos os inputs são controlados. Imutabilidade respeitada (setters sempre recebem novos valores, nunca mutações). Props fluem do pai para o filho sem violações. Zero warnings de componente não-controlado no console. |

**Evidências a verificar:**
- [ ] `<input value={...} onChange={...} />` com ambos os atributos em `Buscador.jsx`
- [ ] Setters do `useState` chamados com **novos valores**, não mutações
- [ ] Estado de `pokemons`, `loading` e `erro` residem em `App.jsx`
- [ ] Callbacks passados como props do pai para o filho (não ao contrário)
- [ ] Zero `Warning: A component is changing an uncontrolled input` no console

---

## Critério 3 — Manipulação Assíncrona e Tratamento de Exceções

**Peso: 10 pontos**

Avalia o domínio de `async/await`, o uso correto do `try/catch/finally`, a verificação de `resp.ok`, e a implementação dos estados de loading e erro na UI.

| Nível | Pontos | Descrição |
|---|---|---|
| **Insuficiente** | 0 – 2 | Nenhuma operação assíncrona implementada, ou usa `.then()` de forma aninhada sem tratamento de erros. Ausência de `e.preventDefault()`. A página recarrega ao submeter o formulário. |
| **Regular** | 3 – 5 | `async/await` usado, mas sem `try/catch`. Erros HTTP (404, 500) não são tratados — a aplicação crasha silenciosamente. Sem estado de loading. `e.preventDefault()` pode estar ausente. |
| **Bom** | 6 – 8 | `try/catch/finally` implementado. `e.preventDefault()` presente. Loading e erro são exibidos na UI. Porém, pode não verificar `resp.ok` (confia apenas no catch de erros de rede) ou não tratar erros 404 como caso de negócio separado. |
| **Excelente** | 9 – 10 | Fluxo completo: `e.preventDefault()`, `setLoading(true)`, Template Literal na URL, verificação de `resp.ok` com `throw` manual diferenciado por status code, `catch` genérico para erros de rede, `finally` para reset do loading. UI exibe três estados distintos: loading (skeleton/spinner), erro (mensagem clara) e sucesso (resultados). |

**Evidências a verificar:**
- [ ] `e.preventDefault()` presente no `onSubmit`
- [ ] `async/await` na função de busca
- [ ] `try/catch/finally` estruturado corretamente
- [ ] `if (!resp.ok) throw new Error(...)` — não depende apenas de falhas de rede
- [ ] Template Literal para construção da URL: `` `${BASE_URL}/pokemon/${termo}` ``
- [ ] UI exibe spinner/skeleton durante o loading
- [ ] UI exibe mensagem de erro amigável (não um `alert()` ou `console.error()`)

---

## Critério 4 — Qualidade de Código, Semântica HTML e Fidelidade Visual (UI/UX)

**Peso: 10 pontos**

Avalia a qualidade do JSX semântico, as práticas de Clean Code, a responsividade do layout e a fidelidade ao design proposto com Tailwind CSS.

| Nível | Pontos | Descrição |
|---|---|---|
| **Insuficiente** | 0 – 2 | Código confuso, sem indentação consistente. Uso extensivo de `div` para tudo (sem semântica). Sem Tailwind ou CSS. Layout quebrado em mobile. `console.log` de debug no código entregue. |
| **Regular** | 3 – 5 | Código legível, mas sem semântica HTML (`<form>`, `<article>`, `<header>`, `<main>`). Layout funcional mas sem responsividade. Tailwind usado, mas apenas classes básicas sem personalização. Código comentado desnecessário presente. |
| **Bom** | 6 – 8 | HTML semântico utilizado. Layout responsivo com Grid/Flexbox do Tailwind. Estados visuais de hover e transições implementados. Código limpo, sem comentários de debug. Pode faltar feedback visual refinado (ex: `aria-*`, animações). |
| **Excelente** | 9 – 10 | HTML semântico completo (`form[role=search]`, `article`, `header`, `main`, `footer`). Layout totalmente responsivo (mobile → desktop). Tailwind com tema customizado, animações, estados de hover sofisticados e dark mode. Atributos `aria-*` para acessibilidade. Imagens com `loading="lazy"` e `alt` descritivo. Zero `console.log` no código final. |

**Evidências a verificar:**
- [ ] `<form>` com `onSubmit` (não `<div onClick>`)
- [ ] `<article>` ou elemento semântico equivalente no card
- [ ] `<input>` com `aria-label` ou `<label>` associado
- [ ] Grid responsivo: mínimo 2 colunas no mobile, mais em desktop
- [ ] Transições CSS (hover) nos cards
- [ ] Zero `console.log` de debug no código entregue

---

## Critério 5 — Uso Correto da Prop `key` no Virtual DOM

**Peso: 10 pontos**

Avalia a compreensão do algoritmo de reconciliação do React e a aplicação correta da prop `key` em todas as iterações de lista.

| Nível | Pontos | Descrição |
|---|---|---|
| **Insuficiente** | 0 – 2 | Prop `key` ausente em todos os `.map()`. Console exibe múltiplos warnings `Each child in a list should have a unique key prop`. |
| **Regular** | 3 – 5 | `key` presente em alguns `.map()` mas ausente em outros (ex: presente nos cards, ausente nos badges de tipo). Ou usa `key={Math.random()}` que viola a estabilidade. |
| **Bom** | 6 – 8 | `key` presente em todos os `.map()` visíveis. Usa o índice do array em pelo menos um caso (`key={index}`), o que é um anti-padrão. Zero warnings de `key` no console. |
| **Excelente** | 9 – 10 | `key` corretamente aplicada em **todos** os `.map()` com valores únicos e estáveis extraídos do payload da API (ex: `pokemon.id`, `type.name`, `stat.name`). Nunca usa índice do array como `key`. Zero warnings no console. O aluno consegue explicar no README por que `key={index}` é um anti-padrão. |

**Evidências a verificar:**
- [ ] `key={pokemon.id}` (ou equivalente) no `.map()` principal de `GridResultados`
- [ ] `key={type.name}` (ou equivalente) no `.map()` de tipos em `CartaoEntidade`
- [ ] Zero `Warning: Each child in a list should have a unique "key" prop` no console do navegador
- [ ] Nenhum `key={index}` ou `key={Math.random()}` no código

---

## Critério 6 — Qualidade da Documentação Técnica (README.md)

**Peso: 10 pontos**

Avalia a completude, a clareza e a profundidade técnica das justificativas no `README.md`.

| Nível | Pontos | Descrição |
|---|---|---|
| **Insuficiente** | 0 – 2 | README inexistente, ou contém apenas o conteúdo padrão gerado pelo Vite. Sem instruções de uso. |
| **Regular** | 3 – 5 | README com guia de instalação e estrutura de diretórios. Justificativas técnicas ausentes ou superficiais (ex: "usei `key` porque o React pede"). Sem mapeamento do payload da API. |
| **Bom** | 6 – 8 | Guia de instalação completo. Registro de alterações em relação ao boilerplate. Justificativas técnicas presentes mas genéricas — não específicas ao projeto (poderiam ser copiadas de qualquer tutorial). |
| **Excelente** | 9 – 10 | README de nível de produção cobrindo: (1) Guia de início rápido com comandos exatos, (2) Registro de alterações do boilerplate, (3) Justificativas técnicas específicas e aprofundadas para cada escolha arquitetural (SSOT, `preventDefault`, `key`, SRP, `Promise.all`), (4) Mapeamento completo do payload da API com tabela de campos utilizados. Escrita clara, sem erros ortográficos, com exemplos de código. |

**Evidências a verificar:**
- [ ] Seção com `npm install` e `npm run dev`
- [ ] Listagem de arquivos adicionados/removidos vs. boilerplate
- [ ] Justificativa de por que o estado está no `App.jsx` (SSOT)
- [ ] Justificativa de `e.preventDefault()`
- [ ] Justificativa de `key` com explicação do anti-padrão `key={index}`
- [ ] Justificativa de SRP com tabela de responsabilidades por componente
- [ ] Mapeamento do payload JSON da API utilizada

---

## Planilha de Pontuação

| # | Critério | Peso | Pontuação (0–10) | Subtotal |
|---|---|---|---|---|
| 1 | Arquitetura e SRP | 10 pts | ___ | ___ |
| 2 | Gestão de Estado e Componentes Controlados | 10 pts | ___ | ___ |
| 3 | Assincronismo e Tratamento de Erros | 10 pts | ___ | ___ |
| 4 | Qualidade de Código, HTML e UI/UX | 10 pts | ___ | ___ |
| 5 | Prop `key` e Virtual DOM | 10 pts | ___ | ___ |
| 6 | Documentação Técnica (README.md) | 10 pts | ___ | ___ |
| | **TOTAL** | **60 pts** | | **___** |

**Nota Final:** `(Total / 60) × 10 = ___`

---

## Notas ao Avaliador

- **Bônus de Coerência (+0.5):** Se o aluno demonstrar no README compreensão de `Promise.all` vs fetch sequencial, considere adicionar 0.5 na nota final.
- **Penalidade de Integridade Acadêmica:** Código idêntico ao exemplo fornecido sem alterações ou comentários pessoais do aluno deve receber nota zero (0) em todos os critérios.
- **Critério Mínimo de Aprovação:** Para aprovação, o aluno deve obter no mínimo 3 pontos em cada critério individualmente, mesmo que a média total seja suficiente. Critérios com 0–2 pontos indicam lacunas conceituais fundamentais que requerem reforço.

---

*Rubrica elaborada para o projeto acadêmico PokéBuscador — Engenharia de Qualidade e Casos de Teste*
