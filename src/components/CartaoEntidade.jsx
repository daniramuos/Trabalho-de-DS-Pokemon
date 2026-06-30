/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * CartaoEntidade.jsx — Componente Atômico Visual do Card
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * RESPONSABILIDADE ÚNICA (SRP):
 * Este componente é responsável EXCLUSIVAMENTE pela apresentação visual
 * de UM único Pokémon. Ele recebe os dados via props e os exibe.
 *
 * É o componente mais "puro" da aplicação: não gerencia estado global,
 * não faz fetch, não conhece os irmãos — é completamente auto-contido.
 *
 * PASSO 6 — MODULARIZAÇÃO:
 * Ao isolar a lógica de apresentação de um único item aqui, garantimos que:
 *   - Alterações visuais no card não afetam o grid ou o formulário.
 *   - O card pode ser reutilizado em outros contextos (ex: página de detalhes).
 *   - O código de iteração em GridResultados fica limpo e focado.
 *
 * PASSO 2 — DOMÍNIO (Estrutura dos dados recebidos):
 * O objeto `pokemon` tem a forma:
 *   {
 *     id:      number,
 *     name:    string,
 *     sprites: { front_default: string | null },
 *     types:   [ { type: { name: string } }, ... ],
 *     stats:   [ { base_stat: number, stat: { name: string } }, ... ]
 *   }
 */

// ─── Mapa de cores por tipo de Pokémon ────────────────────────────────────────
// Centralizar este mapeamento aqui mantém a lógica de apresentação coesa.
// Classes Tailwind completas (sem concatenação parcial) para garantir que o
// compilador JIT do Tailwind inclua todas as classes no bundle final.
const TYPE_COLORS = {
  fire:     'bg-red-500/20 text-red-300 border-red-500/40',
  water:    'bg-blue-500/20 text-blue-300 border-blue-500/40',
  grass:    'bg-green-500/20 text-green-300 border-green-500/40',
  electric: 'bg-yellow-400/20 text-yellow-300 border-yellow-400/40',
  ice:      'bg-cyan-400/20 text-cyan-300 border-cyan-400/40',
  fighting: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
  poison:   'bg-purple-500/20 text-purple-300 border-purple-500/40',
  ground:   'bg-amber-600/20 text-amber-400 border-amber-600/40',
  flying:   'bg-indigo-400/20 text-indigo-300 border-indigo-400/40',
  psychic:  'bg-pink-500/20 text-pink-300 border-pink-500/40',
  bug:      'bg-lime-500/20 text-lime-300 border-lime-500/40',
  rock:     'bg-stone-500/20 text-stone-300 border-stone-500/40',
  ghost:    'bg-violet-700/20 text-violet-300 border-violet-700/40',
  dragon:   'bg-blue-700/20 text-blue-400 border-blue-700/40',
  dark:     'bg-gray-700/20 text-gray-300 border-gray-700/40',
  steel:    'bg-slate-400/20 text-slate-300 border-slate-400/40',
  fairy:    'bg-fuchsia-400/20 text-fuchsia-300 border-fuchsia-400/40',
  normal:   'bg-gray-400/20 text-gray-300 border-gray-400/40',
}

// Stats que queremos exibir no card, com rótulos traduzidos.
const STATS_EXIBIDAS = ['hp', 'attack', 'defense', 'speed']
const STAT_LABELS = {
  hp:       'HP',
  attack:   'ATK',
  defense:  'DEF',
  speed:    'SPD',
}

/**
 * CartaoEntidade
 *
 * @param {Object} props
 * @param {Object} props.pokemon - Objeto completo de um Pokémon (ver estrutura acima).
 */
export default function CartaoEntidade({ pokemon }) {
  const { id, name, sprites, types, stats } = pokemon

  // Obtém a cor de fundo do card baseada no tipo primário do Pokémon.
  const tipoPrimario = types[0]?.type?.name ?? 'normal'
  const corTipo = TYPE_COLORS[tipoPrimario] ?? TYPE_COLORS.normal

  // Filtra apenas as stats que queremos exibir no card compacto.
  const statsFiltradas = stats.filter((s) => STATS_EXIBIDAS.includes(s.stat.name))

  // Formata o ID com zero à esquerda (ex: 1 → #001)
  const idFormatado = `#${String(id).padStart(3, '0')}`

  // URL da imagem. Usamos o sprite "dream world" de maior qualidade quando
  // disponível, com fallback para o sprite padrão.
  const imagemUrl =
    sprites?.other?.['dream_world']?.front_default ||
    sprites?.other?.['official-artwork']?.front_default ||
    sprites?.front_default

  return (
    /*
     * `animate-fade-in-up` é a animação customizada definida em tailwind.config.js.
     * Ela cria um efeito de surgimento suave quando o card é montado na DOM.
     * O grupo/hover no container ativa os estados de hover dos filhos.
     */
    <article
      className="
        group relative overflow-hidden
        bg-pokemon-card border border-pokemon-border
        rounded-2xl p-4 flex flex-col items-center gap-3
        hover:border-pokemon-blue hover:shadow-lg hover:shadow-pokemon-blue/20
        hover:-translate-y-1
        transition-all duration-300 ease-out
        animate-fade-in-up
        cursor-default
      "
      aria-label={`Pokémon ${name}, número ${id}`}
    >
      {/* ── Número ID ── */}
      <span className="absolute top-2 right-3 text-pokemon-muted text-xs font-mono">
        {idFormatado}
      </span>

      {/* ── Imagem do Pokémon ── */}
      <div className="w-24 h-24 flex items-center justify-center mt-2">
        {imagemUrl ? (
          <img
            src={imagemUrl}
            alt={`Sprite do Pokémon ${name}`}
            className="
              w-full h-full object-contain
              drop-shadow-[0_0_8px_rgba(74,144,226,0.4)]
              group-hover:scale-110 group-hover:drop-shadow-[0_0_16px_rgba(74,144,226,0.8)]
              transition-transform duration-300
            "
            // `loading="lazy"` adia o carregamento da imagem até ela estar
            // próxima do viewport — melhora o desempenho de páginas com muitos cards.
            loading="lazy"
          />
        ) : (
          // Fallback quando a API não retorna imagem
          <div
            className="w-20 h-20 rounded-full bg-pokemon-border flex items-center justify-center text-3xl"
            aria-label="Imagem não disponível"
          >
            ❓
          </div>
        )}
      </div>

      {/* ── Nome ── */}
      <h3 className="font-semibold text-white text-sm capitalize text-center leading-tight">
        {name}
      </h3>

      {/* ── Tipos ── */}
      <div className="flex flex-wrap justify-center gap-1.5">
        {types.map(({ type }) => (
          /*
           * Aqui também usamos `key` — agora com `type.name`, que é único
           * dentro do array de tipos de um Pokémon.
           */
          <span
            key={type.name}
            className={`
              text-[10px] font-semibold capitalize px-2 py-0.5 rounded-full border
              ${TYPE_COLORS[type.name] ?? TYPE_COLORS.normal}
            `}
          >
            {type.name}
          </span>
        ))}
      </div>

      {/* ── Stats ── */}
      <div className="w-full mt-1 grid grid-cols-2 gap-x-3 gap-y-1.5">
        {statsFiltradas.map(({ base_stat, stat }) => (
          <div key={stat.name} className="flex flex-col gap-0.5">
            <div className="flex justify-between items-center">
              <span className="text-[9px] text-pokemon-muted uppercase tracking-wider font-medium">
                {STAT_LABELS[stat.name] ?? stat.name}
              </span>
              <span className="text-[9px] text-white font-semibold tabular-nums">
                {base_stat}
              </span>
            </div>
            {/* Barra de progresso da stat */}
            <div className="h-1 w-full bg-pokemon-border rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-pokemon-blue transition-all duration-700"
                // Normalizamos a stat em relação a 255 (máximo possível na PokéAPI).
                style={{ width: `${Math.min((base_stat / 255) * 100, 100)}%` }}
                role="progressbar"
                aria-valuenow={base_stat}
                aria-valuemin={0}
                aria-valuemax={255}
                aria-label={`${stat.name}: ${base_stat} de 255`}
              />
            </div>
          </div>
        ))}
      </div>
    </article>
  )
}
