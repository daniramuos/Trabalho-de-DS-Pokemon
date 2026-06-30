/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * Buscador.jsx — Componente de Formulário Controlado
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * RESPONSABILIDADE ÚNICA (SRP):
 * Este componente é responsável EXCLUSIVAMENTE por:
 *   1. Renderizar o campo de input de texto.
 *   2. Gerenciar o estado LOCAL do input (o texto digitado).
 *   3. Disparar o evento de busca para o componente pai via callback `onBuscar`.
 *
 * Ele NÃO sabe como buscar dados, NÃO conhece a API, NÃO armazena resultados.
 *
 * PASSO 3 — COMPONENTES CONTROLADOS:
 * ────────────────────────────────────
 * Em React, um "Componente Controlado" é aquele onde o estado do formulário
 * é gerenciado pelo React (via useState), e NÃO pelo próprio DOM.
 *
 * Isso cria um ciclo explícito:
 *   Estado React → prop `value` no <input> → usuário digita → onChange dispara
 *   → setState atualiza o estado → React re-renderiza o <input> com o novo valor.
 *
 * Vantagem: o React sempre tem a "verdade" sobre o que está no campo, permitindo
 * validações em tempo real, transformações (ex: toLowerCase) e reset programático.
 */

import { useState } from 'react'

/**
 * Buscador
 *
 * @param {Object}   props
 * @param {Function} props.onBuscar - Callback chamado com o texto do input ao submeter.
 * @param {boolean}  props.loading  - Se true, desabilita o botão durante a busca.
 */
export default function Buscador({ onBuscar, loading }) {
  // ─── PASSO 3 — ESTADO LOCAL DO INPUT ──────────────────────────────────────
  // `termoBusca` só existe aqui porque só o Buscador precisa saber o que
  // o usuário está digitando no momento. Isso evita que o App.jsx precise
  // gerenciar algo que não lhe diz respeito — princípio de encapsulamento.
  const [termoBusca, setTermoBusca] = useState('')

  // ─── PASSO 4 — HANDLER DE SUBMIT ──────────────────────────────────────────
  /**
   * handleSubmit intercepta o evento de envio do formulário HTML nativo.
   *
   * Por que `e.preventDefault()`?
   * Sem ele, o navegador tentaria recarregar a página com os dados do form
   * no query string da URL — comportamento padrão de formulários HTML que
   * não queremos em SPAs (Single Page Applications).
   *
   * @param {React.FormEvent} e - O evento de submit do formulário.
   */
  const handleSubmit = (e) => {
    e.preventDefault() // 🔑 Impede o comportamento padrão do navegador
    onBuscar(termoBusca) // Delega a lógica de busca ao componente pai
  }

  return (
    <form
      onSubmit={handleSubmit}
      // role="search" é um atributo ARIA que melhora a acessibilidade,
      // indicando para leitores de tela que este é um formulário de busca.
      role="search"
      className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto mb-10"
    >
      <div className="relative flex-1">
        {/* Ícone de lupa posicionado absolutamente dentro do input */}
        <span
          className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-pokemon-muted"
          aria-hidden="true"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
            />
          </svg>
        </span>

        {/*
          COMPONENTE CONTROLADO em ação:
          - `value={termoBusca}` vincula o input ao estado React.
          - `onChange` atualiza o estado a cada tecla pressionada.
          - Sem esses dois atributos juntos, o input seria "não-controlado"
            e o React não saberia seu valor atual.
        */}
        <input
          type="text"
          id="campo-busca"
          name="busca"
          value={termoBusca}
          onChange={(e) => setTermoBusca(e.target.value)}
          placeholder="Nome do Pokémon (ex: pikachu)"
          autoComplete="off"
          aria-label="Digite o nome do Pokémon para buscar"
          className="
            w-full pl-9 pr-4 py-3 rounded-xl text-sm
            bg-pokemon-card border border-pokemon-border
            text-white placeholder-pokemon-muted
            focus:outline-none focus:ring-2 focus:ring-pokemon-blue focus:border-transparent
            transition-all duration-200
          "
        />
      </div>

      <button
        type="submit"
        // Desabilitar o botão durante o loading previne submissões duplicadas,
        // um problema clássico em formulários assíncronos.
        disabled={loading}
        className="
          px-6 py-3 rounded-xl text-sm font-semibold
          bg-pokemon-blue text-white
          hover:bg-blue-500 active:scale-95
          disabled:opacity-50 disabled:cursor-not-allowed
          transition-all duration-200 whitespace-nowrap
          focus:outline-none focus:ring-2 focus:ring-pokemon-yellow
        "
      >
        {/* Feedback visual inline no botão durante o carregamento */}
        {loading ? (
          <span className="flex items-center gap-2">
            {/* Spinner SVG animado via Tailwind */}
            <svg
              className="animate-spin h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12" cy="12" r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8z"
              />
            </svg>
            Buscando...
          </span>
        ) : (
          'Buscar'
        )}
      </button>
    </form>
  )
}
