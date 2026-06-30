/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * GridResultados.jsx — Orquestrador de Layout e Iteração de Lista
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * RESPONSABILIDADE ÚNICA (SRP):
 * Este componente é responsável por:
 *   1. Decidir QUAL estado da UI exibir (loading, erro, vazio, resultados).
 *   2. Renderizar o grid responsivo que contém os cards.
 *   3. Iterar sobre a lista de pokémons e instanciar um <CartaoEntidade> por item.
 *
 * Ele NÃO sabe como buscar dados, NÃO gerencia o formulário,
 * NÃO renderiza os detalhes visuais de cada card (isso é delegado ao CartaoEntidade).
 *
 * PASSO 5 — VIRTUAL DOM E A PROP `key`:
 * ────────────────────────────────────────
 * Ao renderizar uma lista com `.map()`, React EXIGE que cada item tenha uma
 * prop `key` com um valor ÚNICO e ESTÁVEL.
 *
 * Por quê? O algoritmo de reconciliação do React (Virtual DOM Diffing) usa a
 * `key` para identificar quais itens foram adicionados, removidos ou reordenados
 * entre re-renderizações, evitando re-renders desnecessários de toda a lista.
 *
 * ❌ ERRADO: key={index} — o índice muda quando itens são reordenados/removidos,
 *    causando bugs visuais e de performance.
 * ✅ CORRETO: key={pokemon.id} — o ID da PokéAPI é único, estável e imutável.
 */

import CartaoEntidade from './CartaoEntidade.jsx'

/**
 * GridResultados
 *
 * @param {Object}   props
 * @param {Array}    props.pokemons       - Array de objetos Pokémon com detalhes.
 * @param {boolean}  props.loading        - True enquanto a busca está em andamento.
 * @param {string|null} props.erro        - Mensagem de erro ou null.
 * @param {boolean}  props.buscaRealizada - True após a primeira busca.
 */
export default function GridResultados({ pokemons, loading, erro, buscaRealizada }) {

  // ─── RENDERIZAÇÃO CONDICIONAL — Máquina de Estados da UI ──────────────────
  // Cada `if` abaixo representa um estado exclusivo da interface.
  // Esta abordagem (early return) mantém o JSX principal limpo e legível.

  // Estado 1: Carregando
  if (loading) {
    return (
      <div
        className="flex flex-col items-center justify-center py-20 gap-4"
        role="status"
        aria-live="polite"
        aria-label="Carregando resultados"
      >
        {/* Grid de skeletons animados — feedback visual de carregamento */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 w-full">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="bg-pokemon-card border border-pokemon-border rounded-2xl h-52 animate-pulse"
            />
          ))}
        </div>
        <p className="text-pokemon-muted text-sm mt-2">Consultando a Pokédex...</p>
      </div>
    )
  }

  // Estado 2: Erro
  if (erro) {
    return (
      <div
        className="flex flex-col items-center justify-center py-20 gap-3 text-center"
        role="alert"
        aria-live="assertive"
      >
        <span className="text-5xl" aria-hidden="true">💥</span>
        <p className="text-pokemon-red font-semibold text-lg">{erro}</p>
        <p className="text-pokemon-muted text-sm max-w-xs">
          Verifique o nome digitado, sua conexão com a internet e tente novamente.
        </p>
      </div>
    )
  }

  // Estado 3: Ainda não buscou nada (tela inicial)
  if (!buscaRealizada) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3 text-center">
        <span className="text-6xl" aria-hidden="true">🔍</span>
        <p className="text-pokemon-muted text-sm">
          Use o campo acima para iniciar sua busca na Pokédex.
        </p>
      </div>
    )
  }

  // Estado 4: Busca concluída mas sem resultados (não deve ocorrer com PokéAPI,
  // mas é uma boa prática de robustez tratar este caso)
  if (pokemons.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3 text-center">
        <span className="text-6xl" aria-hidden="true">🌫️</span>
        <p className="text-pokemon-muted text-sm">Nenhum resultado encontrado.</p>
      </div>
    )
  }

  // Estado 5: Resultados disponíveis — o caminho feliz (Happy Path)
  return (
    <section aria-label={`${pokemons.length} Pokémon(s) encontrado(s)`}>
      {/* Label de contagem */}
      <p className="text-pokemon-muted text-xs mb-4 text-center">
        {pokemons.length === 1
          ? '1 Pokémon encontrado'
          : `${pokemons.length} Pokémons encontrados`}
      </p>

      {/*
        Grid responsivo com Tailwind:
        - 2 colunas em mobile
        - 3 colunas em telas sm (≥640px)
        - 4 colunas em telas lg (≥1024px)
      */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {pokemons.map((pokemon) => (
          /*
           * PASSO 5 — PROP `key` CORRETA:
           * Usamos `pokemon.id` (número único da PokéAPI), não o índice do array.
           * O React usa este valor para identificar o elemento na Virtual DOM.
           */
          <CartaoEntidade key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
    </section>
  )
}
