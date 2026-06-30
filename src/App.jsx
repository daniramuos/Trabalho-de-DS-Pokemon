/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * App.jsx — Orquestrador Central de Estado
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * CONCEITO ARQUITETURAL: Single Source of Truth (SSOT)
 * ─────────────────────────────────────────────────────
 * Todo o estado da aplicação (resultados, loading, erro) reside AQUI e apenas
 * aqui. Os componentes filhos são "burros" — eles recebem dados via props e
 * devolvem eventos via callbacks. Isso implementa o padrão de fluxo
 * unidirecional de dados (Unidirectional Data Flow), que torna o estado
 * previsível, rastreável e fácil de depurar.
 *
 * Nunca eleve o estado para um nível desnecessariamente alto nem o fragmente
 * entre componentes irmãos sem um motivo claro.
 *
 * PASSO 2 — DOMÍNIO: Mapeamento do payload da PokéAPI
 * ─────────────────────────────────────────────────────
 * A PokéAPI retorna dois níveis de dados:
 *
 * Nível 1 — Listagem (GET /pokemon?limit=N):
 *   { results: [ { name: string, url: string }, ... ] }
 *
 * Nível 2 — Detalhes (GET /pokemon/{name}):
 *   {
 *     id:      number,         ← chave única para prop `key`
 *     name:    string,
 *     sprites: { front_default: string },  ← URL da imagem
 *     types:   [ { type: { name: string } }, ... ],
 *     stats:   [ { base_stat: number, stat: { name: string } }, ... ]
 *   }
 *
 * Como a rota /pokemon?limit=N só retorna nomes e URLs, fazemos um segundo
 * fetch em paralelo (Promise.all) para obter os detalhes completos de cada um.
 */

import { useState, useEffect } from 'react'
import Buscador from './components/Buscador.jsx'
import GridResultados from './components/GridResultados.jsx'

// ─── Constante de configuração da API ─────────────────────────────────────────
// Centralizar a URL base aqui facilita a manutenção. Se a API mudar, alteramos
// em um único lugar. Boa prática de Clean Code: evitar "magic strings" espalhadas.
const API_BASE_URL = 'https://pokeapi.co/api/v2'

// ─── Limite padrão de resultados por busca ────────────────────────────────────
const DEFAULT_LIMIT = 12

export default function App() {
  // ─── PASSO 3 — ESTADO ───────────────────────────────────────────────────────
  // useState retorna um par [valorAtual, funçãoAtualizadora].
  // Nunca mute o estado diretamente (ex: pokemons.push(...) é ERRADO).
  // Sempre use o setter para garantir a re-renderização e a imutabilidade.

  /** @type {[Array, Function]} Lista de objetos Pokémon com detalhes completos */
  const [pokemons, setPokemons] = useState([])

  /** @type {[boolean, Function]} Controla o estado de carregamento da UI */
  const [loading, setLoading] = useState(false)

  /** @type {[string|null, Function]} Armazena mensagem de erro ou null */
  const [erro, setErro] = useState(null)

  /** @type {[boolean, Function]} True após a primeira busca ser realizada */
  const [buscaRealizada, setBuscaRealizada] = useState(false)

  // ─── PASSO 4 — ASSINCRONISMO ────────────────────────────────────────────────
  /**
   * handleBuscar é o callback central de busca.
   * É definido aqui (no pai) porque precisa atualizar o estado que vive aqui.
   * Será passado como prop para o componente <Buscador />.
   *
   * @param {string} termoBusca - O texto digitado pelo usuário no formulário.
   */
  // Adicione este estado no topo, junto com os outros
const [todosPokemons, setTodosPokemons] = useState([])

// Carrega a lista completa uma vez só quando o app inicia
useEffect(() => {
  fetch(`${API_BASE_URL}/pokemon?limit=1500`)
    .then(r => r.json())
    .then(d => setTodosPokemons(d.results))
}, [])

// Substitua o handleBuscar por este
const handleBuscar = async (termoBusca) => {
  setLoading(true)
  setErro(null)
  setPokemons([])
  setBuscaRealizada(true)

  try {
    const termo = termoBusca.trim().toLowerCase()

    // Filtra localmente pelo nome parcial
    const filtrados = termo === ''
      ? todosPokemons.slice(0, DEFAULT_LIMIT)
      : todosPokemons.filter(p => p.name.includes(termo)).slice(0, DEFAULT_LIMIT)

    if (filtrados.length === 0) {
      throw new Error(`Nenhum Pokémon encontrado com "${termoBusca}".`)
    }

    // Busca os detalhes de cada resultado em paralelo
    const detalhes = await Promise.all(
      filtrados.map(p => fetch(p.url).then(r => r.json()))
    )

    setPokemons(detalhes)
  } catch (error) {
    setErro(error.message)
  } finally {
    setLoading(false)
  }
}

  // ─── RENDERIZAÇÃO ───────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-pokemon-dark font-body">
      {/* ── Cabeçalho ── */}
      <header className="border-b border-pokemon-border bg-pokemon-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-3">
          {/* Ícone SVG inline de Pokébola — sem dependência externa */}
          <svg
            viewBox="0 0 100 100"
            className="w-9 h-9 flex-shrink-0"
            aria-hidden="true"
          >
            <circle cx="50" cy="50" r="48" fill="#FF3B3B" stroke="#1A1A2E" strokeWidth="4" />
            <path d="M2 50 Q2 2 50 2 Q98 2 98 50" fill="#FF3B3B" />
            <path d="M2 50 Q2 98 50 98 Q98 98 98 50" fill="#f0f0f0" />
            <rect x="2" y="46" width="96" height="8" fill="#1A1A2E" />
            <circle cx="50" cy="50" r="14" fill="#1A1A2E" />
            <circle cx="50" cy="50" r="10" fill="white" />
            <circle cx="50" cy="50" r="5" fill="#f0f0f0" stroke="#1A1A2E" strokeWidth="2" />
          </svg>

          <div>
            <h1 className="font-display text-pokemon-yellow text-sm leading-tight tracking-tight">
              PokéBuscador
            </h1>
            <p className="text-pokemon-muted text-xs mt-0.5">
              Engenharia de React · PokéAPI
            </p>
          </div>
        </div>
      </header>

      {/* ── Conteúdo Principal ── */}
      <main className="max-w-6xl mx-auto px-4 py-10">
        {/* Hero Section */}
        <section className="text-center mb-10">
          <h2 className="font-display text-pokemon-blue text-lg sm:text-xl leading-relaxed mb-3">
            Busque qualquer Pokémon
          </h2>
          <p className="text-pokemon-muted text-sm max-w-md mx-auto">
            Digite um nome para busca específica, ou deixe em branco e pressione
            <strong className="text-white"> Buscar</strong> para explorar os primeiros{' '}
            {DEFAULT_LIMIT} Pokémons.
          </p>
        </section>

        {/*
          Passamos `onBuscar` como prop para o Buscador.
          O Buscador não sabe "o que fazer" com a busca — ele apenas
          notifica o pai quando o formulário é submetido.
          Isso é o princípio de Inversão de Controle (IoC) na prática.
        */}
        <Buscador onBuscar={handleBuscar} loading={loading} />

        {/*
          GridResultados recebe dados somente-leitura.
          Ele não pode modificar o estado — apenas renderizá-lo.
        */}
        <GridResultados
          pokemons={pokemons}
          loading={loading}
          erro={erro}
          buscaRealizada={buscaRealizada}
        />
      </main>

      {/* ── Rodapé ── */}
      <footer className="border-t border-pokemon-border mt-16 py-6 text-center">
        <p className="text-pokemon-muted text-xs">
          Dados fornecidos por{' '}
          <a
            href="https://pokeapi.co"
            target="_blank"
            rel="noopener noreferrer"
            className="text-pokemon-blue hover:text-white transition-colors underline"
          >
            PokéAPI
          </a>
          {' '}· Projeto Acadêmico · Engenharia de Qualidade e Casos de Teste
        </p>
      </footer>
    </div>
  )
}
