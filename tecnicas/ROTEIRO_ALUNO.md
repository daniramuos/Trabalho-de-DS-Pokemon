# 📚 Roteiro do Aluno — Buscador de Entidades com React

> **Para:** Estudante de Desenvolvimento Web  
> **Pré-requisito:** Conhecimento básico de HTML, CSS e JavaScript ES6+  
> **Objetivo Final:** Construir uma aplicação React completa que consome uma API pública,
> aplicando os 6 passos da Engenharia de React de forma incremental e consciente.

---

## Antes de Começar: Homologando sua API

Antes de escrever uma linha de código, você precisa **entender e validar o contrato da API** que irá consumir. Isso evita surpresas durante o desenvolvimento.

### Método 1: via cURL (Terminal)

```bash
# Testa a listagem geral — retorna os primeiros 5 pokémons
curl "https://pokeapi.co/api/v2/pokemon?limit=5"

# Testa a busca por nome específico
curl "https://pokeapi.co/api/v2/pokemon/pikachu"

# Testa um nome inválido para ver a resposta de erro
curl -i "https://pokeapi.co/api/v2/pokemon/banana"
```

O `-i` exibe os cabeçalhos da resposta HTTP, onde você pode verificar o `status: 404` para o caso de erro.

### Método 2: via Console do Navegador (DevTools)

Abra qualquer site, pressione `F12`, vá na aba **Console** e execute:

```javascript
// Teste 1: Listagem geral
const resp1 = await fetch('https://pokeapi.co/api/v2/pokemon?limit=3')
const dados1 = await resp1.json()
console.log('Listagem:', dados1)

// Teste 2: Detalhes de um Pokémon
const resp2 = await fetch('https://pokeapi.co/api/v2/pokemon/pikachu')
const pikachu = await resp2.json()
console.log('ID:', pikachu.id)
console.log('Nome:', pikachu.name)
console.log('Imagem:', pikachu.sprites.front_default)
console.log('Tipos:', pikachu.types.map(t => t.type.name))
console.log('Stats:', pikachu.stats.map(s => `${s.stat.name}: ${s.base_stat}`))

// Teste 3: Como a API responde a erros
const resp3 = await fetch('https://pokeapi.co/api/v2/pokemon/naoexiste')
console.log('Status do erro:', resp3.status) // Deve ser 404
console.log('resp.ok:', resp3.ok) // Deve ser false
```

> **Checkpoint:** Você deve conseguir identificar nos logs: o campo `id` (único), o campo `name`,
> a URL da imagem em `sprites.front_default`, o array `types` e o array `stats`.
> Anote a estrutura — você vai precisar dela nos próximos passos.

---

## Etapa 1 — Setup: Criando o Projeto do Zero (Clean Slate)

### O que você vai fazer
Criar um projeto Vite + React totalmente limpo, instalar e configurar o Tailwind CSS.

### Objetivo Pedagógico
Compreender o papel de cada ferramenta no ecossistema moderno:
- **Vite** é o *build tool* que transforma JSX e módulos ES em código que o navegador entende.
- **Tailwind CSS** é um framework utilitário que elimina a necessidade de escrever CSS manual.
- **PostCSS + Autoprefixer** garantem compatibilidade cross-browser automática.

### Passos

```bash
# 1. Crie o projeto com o template React
npm create vite@latest meu-buscador -- --template react

# 2. Entre na pasta e instale as dependências base
cd meu-buscador
npm install

# 3. Instale o Tailwind CSS e suas dependências de processamento
npm install -D tailwindcss postcss autoprefixer

# 4. Gere os arquivos de configuração do Tailwind
npx tailwindcss init -p
```

Agora faça o **Clean Slate**:
- Delete `src/App.css` e `src/assets/react.svg`
- Substitua o conteúdo de `src/index.css` pelas 3 diretivas do Tailwind (veja o arquivo no projeto exemplo)
- Configure o `tailwind.config.js` adicionando o `content` corretamente

> ⚠️ **Atenção:** Sem configurar o campo `content` no `tailwind.config.js`, o Tailwind não
> saberá quais arquivos escanear e irá gerar um CSS vazio. `content` deve apontar para todos
> os seus arquivos `.jsx`.

---

## Etapa 2 — Domínio: Mapeando o Payload da API

### O que você vai fazer
Criar um arquivo de rascunho (ou comentários no código) documentando a estrutura JSON da API escolhida.

### Objetivo Pedagógico
Desenvolver o hábito de **entender os dados antes de codificar**. Saber quais campos existem, quais são opcionais, e qual campo será usado como `key` única é fundamental antes de criar qualquer componente.

### Exercício

Com base nos testes que você fez na etapa de homologação, responda:

1. Qual campo você usará como `key` única na lista? (deve ser um ID estável)
2. Qual campo contém o texto principal a ser exibido no card?
3. Qual campo contém a imagem? Existe um fallback caso ela seja `null`?
4. Existem campos aninhados (objetos dentro de objetos)? Como você os acessa?

Documente suas respostas como comentários no topo do `App.jsx` ou em um arquivo `DOMINIO.md`.

---

## Etapa 3 — Estado: Componentes Controlados

### O que você vai fazer
Criar o componente `Buscador.jsx` com um formulário cujo estado é gerenciado pelo React.

### Objetivo Pedagógico
Entender a diferença entre um componente **controlado** e um **não-controlado**, e por que o React exige que você seja explícito sobre o valor do input.

### Conceito-Chave: O Ciclo do Componente Controlado

```
useState('')          → valor inicial do estado
     ↓
<input value={estado} />   → React controla o que aparece no campo
     ↓
usuário digita 'pikachu'
     ↓
onChange dispara
     ↓
setState('pikachu')   → atualiza o estado
     ↓
React re-renderiza    → <input value="pikachu" />
```

### Checklist de Implementação

- [ ] `useState('')` para armazenar o texto do input
- [ ] `<input value={termoBusca} onChange={(e) => setTermoBusca(e.target.value)} />`
- [ ] O `value` e o `onChange` devem sempre existir juntos — um sem o outro gera um aviso no console
- [ ] O componente recebe `onBuscar` como prop (callback do pai)

---

## Etapa 4 — Assincronismo: Fetch, Loading e Tratamento de Erros

### O que você vai fazer
Implementar a função `handleBuscar` no `App.jsx` com `async/await`, tratamento de loading e captura de erros.

### Objetivo Pedagógico
Compreender o fluxo completo de uma requisição HTTP assíncrona em React, incluindo os três estados possíveis: **em progresso** (loading), **sucesso** (dados) e **falha** (erro).

### Padrão Try/Catch/Finally

```javascript
const handleBuscar = async (termo) => {
  setLoading(true)  // ← início: ativa o loading
  setErro(null)     // ← limpa erros anteriores

  try {
    // ── Lógica feliz: fetch + .json() ──
    const resp = await fetch(`URL/${termo}`)

    if (!resp.ok) {
      // fetch() NÃO rejeita em erros HTTP!
      // Você precisa checar `resp.ok` manualmente.
      throw new Error(`Erro ${resp.status}`)
    }

    const dados = await resp.json()
    setResultados(dados)

  } catch (error) {
    // ← captura erros de rede E os throw manuais acima
    setErro(error.message)

  } finally {
    // ← SEMPRE executa, com sucesso ou falha
    setLoading(false)
  }
}
```

> **Armadilha clássica:** `fetch()` só rejeita a promise em caso de falha de **rede** (sem internet,
> CORS, etc.). Um erro HTTP como `404 Not Found` **não** rejeita — `resp.ok` será `false`, mas a
> promise é resolvida normalmente. Por isso precisamos do `if (!resp.ok) throw new Error(...)`.

### Checklist de Implementação

- [ ] `async/await` no handler
- [ ] `e.preventDefault()` no `onSubmit` do formulário
- [ ] `setLoading(true)` antes do `try`
- [ ] Verificação de `resp.ok` com `throw` manual
- [ ] `catch` capturando e armazenando a mensagem de erro
- [ ] `finally` resetando o loading
- [ ] Template Literal na construção da URL

---

## Etapa 5 — Virtual DOM: A Prop `key`

### O que você vai fazer
Implementar o `GridResultados.jsx` com a iteração `.map()` e a prop `key` correta.

### Objetivo Pedagógico
Entender como o algoritmo de reconciliação do React (Virtual DOM Diffing) usa a prop `key` para identificar elementos de forma eficiente.

### Analogia: O Registro de Chamada

Imagine que o React faz um "registro de chamada" da lista a cada re-renderização. Sem `key`, ele chama o aluno pelo **número da cadeira** (índice). Se um aluno sair da sala, todos os que estavam atrás dele "mudam de número" — o React fica confuso.

Com `key={id}`, ele chama pelo **nome do aluno** (ID único). Não importa onde o aluno sente — o React sempre o reconhece.

### Regras para `key`

| Regra | Correto | Errado |
|---|---|---|
| Deve ser único dentro da lista | `key={pokemon.id}` | `key={Math.random()}` |
| Deve ser estável entre renders | `key={pokemon.id}` | `key={index}` |
| Não precisa ser global | `key={type.name}` dentro do card | — |
| Deve vir direto na tag retornada pelo `.map()` | `<CartaoEntidade key={p.id} />` | Colocar no filho interno |

### Checklist

- [ ] `key` usada na tag que é **diretamente** o filho do `.map()`
- [ ] O valor de `key` é o campo `id` vindo do payload da API (Etapa 2)
- [ ] Nenhum aviso `Warning: Each child in a list should have a unique "key" prop` no console

---

## Etapa 6 — Modularização: Princípio da Responsabilidade Única

### O que você vai fazer
Criar o `CartaoEntidade.jsx` e garantir que cada componente tenha apenas uma responsabilidade.

### Objetivo Pedagógico
Internalizar o SRP como critério de decisão para modularização: **"Por qual razão este componente precisaria ser alterado?"**

### Exercício de Reflexão

Para cada componente que você criou, responda:

| Componente | Único motivo para alterar |
|---|---|
| `App.jsx` | ? |
| `Buscador.jsx` | ? |
| `GridResultados.jsx` | ? |
| `CartaoEntidade.jsx` | ? |

Se você consegue listar **mais de um** motivo para alterar um componente, provavelmente ele está fazendo mais de uma coisa e deveria ser dividido.

### Checklist Final do Projeto

- [ ] `App.jsx` contém **somente** estado e callbacks — sem JSX de card ou formulário
- [ ] `Buscador.jsx` contém **somente** o formulário — sem lógica de fetch
- [ ] `GridResultados.jsx` contém **somente** o grid e a renderização condicional — sem detalhes de card
- [ ] `CartaoEntidade.jsx` contém **somente** o visual de um item — sem estado global
- [ ] Sem `console.log` de debug no código final
- [ ] Sem código comentado desnecessário
- [ ] A aplicação funciona sem erros no console do navegador

---

## Checklist de Entrega Final

Antes de submeter, verifique:

- [ ] `npm run build` executa sem erros
- [ ] A busca vazia exibe os itens padrão
- [ ] A busca por nome válido exibe o resultado correto
- [ ] A busca por nome inválido exibe a mensagem de erro (não crasha)
- [ ] O botão fica desabilitado durante o loading
- [ ] O `README.md` contém as justificativas das seções 3.1 a 3.4
- [ ] Nenhum aviso de `key` no console
- [ ] Nenhum aviso de componente não-controlado no console

---

*Bons estudos! Lembre-se: a diferença entre um desenvolvedor júnior e sênior não é saber mais sintaxe — é entender o **porquê** por trás de cada escolha.*
