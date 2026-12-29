import { motion } from 'framer-motion'
import { ChevronRight, Star, TrendingDown, TrendingUp } from 'lucide-react'
import type { Match, OddsFormat } from '../types'
import { formatOdds } from '../utils/odds'

interface MatchCardProps {
  match: Match
  oddsFormat: OddsFormat
  selectedKeys: Set<string>
  isFavorite: boolean
  onToggleFavorite: (matchId: string) => void
  onTogglePick: (match: Match, marketId: string, optionId: string) => void
  onOpenMatch: (match: Match) => void
}

export function MatchCard({
  match,
  oddsFormat,
  selectedKeys,
  isFavorite,
  onToggleFavorite,
  onTogglePick,
  onOpenMatch,
}: MatchCardProps) {
  const mainMarket = match.markets[0]
  const extraMarkets = Math.max(0, match.markets.length - 1)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="group relative rounded-2xl border border-white/[0.06] bg-[#111722]/90 p-4 transition hover:border-white/[0.12] hover:bg-[#141C29]"
    >
      {/* Top Meta */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={() => onToggleFavorite(match.id)}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            className="text-slate-600 transition hover:scale-110 hover:text-amber-400"
          >
            <Star
              className={`h-3.5 w-3.5 ${
                isFavorite ? 'fill-amber-400 text-amber-400' : ''
              }`}
            />
          </button>
          {match.isLive ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rose-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose-500" />
              {match.statusText}
            </span>
          ) : (
            <span className="text-[11px] font-medium text-slate-400 tabular-nums">
              {match.statusText}
            </span>
          )}
          <span className="text-slate-600">•</span>
          <span className="truncate text-[11px] font-medium text-slate-400">
            {match.league}
          </span>
        </div>

        <button
          onClick={() => onOpenMatch(match)}
          className="inline-flex items-center gap-0.5 rounded-lg bg-white/[0.04] px-2 py-0.5 text-[11px] font-semibold text-slate-300 transition hover:bg-emerald-400/15 hover:text-emerald-300"
        >
          +{extraMarkets}
          <ChevronRight className="h-3 w-3" />
        </button>
      </div>

      {/* Main Row: Teams + Odds */}
      <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
        {/* Teams */}
        <button
          onClick={() => onOpenMatch(match)}
          className="flex-1 space-y-2 text-left"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[10px] font-extrabold ring-1 ring-white/15"
                style={{ backgroundColor: match.home.color, color: match.home.accent }}
              >
                {match.home.short.slice(0, 2)}
              </span>
              <span className="truncate text-sm font-semibold text-slate-100 group-hover:text-white">
                {match.home.name}
              </span>
            </div>
            {match.isLive && match.home.score !== undefined && (
              <motion.span
                key={`home-${match.home.score}`}
                initial={{ scale: 1.35, color: '#10F48B' }}
                animate={{ scale: 1, color: '#F8FAFC' }}
                transition={{ duration: 0.45 }}
                className="font-mono text-sm font-bold tabular-nums"
              >
                {match.home.score}
              </motion.span>
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[10px] font-extrabold ring-1 ring-white/15"
                style={{ backgroundColor: match.away.color, color: match.away.accent }}
              >
                {match.away.short.slice(0, 2)}
              </span>
              <span className="truncate text-sm font-semibold text-slate-100 group-hover:text-white">
                {match.away.name}
              </span>
            </div>
            {match.isLive && match.away.score !== undefined && (
              <motion.span
                key={`away-${match.away.score}`}
                initial={{ scale: 1.35, color: '#10F48B' }}
                animate={{ scale: 1, color: '#F8FAFC' }}
                transition={{ duration: 0.45 }}
                className="font-mono text-sm font-bold tabular-nums"
              >
                {match.away.score}
              </motion.span>
            )}
          </div>
        </button>

        {/* Odds Buttons */}
        <div
          className={`grid shrink-0 gap-2 sm:w-[276px] ${
            mainMarket.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
          }`}
        >
          {mainMarket.options.map((opt) => {
            const key = `${match.id}::${mainMarket.id}::${opt.id}`
            const isSelected = selectedKeys.has(key)
            const flashClass =
              opt.direction === 'up'
                ? 'animate-odds-up'
                : opt.direction === 'down'
                ? 'animate-odds-down'
                : ''
            return (
              <motion.button
                key={opt.id}
                whileTap={{ scale: 0.93 }}
                onClick={() => onTogglePick(match, mainMarket.id, opt.id)}
                className={`relative flex flex-col items-center justify-center rounded-xl border px-2.5 py-2 transition ${flashClass} ${
                  isSelected
                    ? 'border-emerald-400 bg-emerald-400 text-slate-950 shadow-md shadow-emerald-500/20'
                    : 'border-white/[0.07] bg-white/[0.03] text-slate-100 hover:border-emerald-400/40 hover:bg-white/[0.07]'
                }`}
              >
                <span
                  className={`max-w-full truncate text-[10px] font-medium ${
                    isSelected ? 'text-slate-900' : 'text-slate-400'
                  }`}
                >
                  {opt.label}
                </span>
                <span className="mt-0.5 flex items-center gap-0.5 font-mono text-xs font-bold tabular-nums sm:text-[13px]">
                  {formatOdds(opt.value, oddsFormat)}
                  {!isSelected && opt.direction === 'up' && (
                    <TrendingUp className="h-3 w-3 text-emerald-400" />
                  )}
                  {!isSelected && opt.direction === 'down' && (
                    <TrendingDown className="h-3 w-3 text-rose-400" />
                  )}
                </span>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Subtle Win Probability Strip */}
      <div className="mt-3.5 flex h-1 overflow-hidden rounded-full bg-white/[0.04]">
        <div
          className="h-full transition-all duration-500"
          style={{ width: `${match.winProb[0]}%`, backgroundColor: match.home.color }}
        />
        {match.winProb[1] > 0 && (
          <div
            className="h-full bg-slate-500/60 transition-all duration-500"
            style={{ width: `${match.winProb[1]}%` }}
          />
        )}
        <div
          className="h-full transition-all duration-500"
          style={{ width: `${match.winProb[2]}%`, backgroundColor: match.away.color }}
        />
      </div>
    </motion.div>
  )
}
