import { AnimatePresence, motion } from 'framer-motion'
import { Activity, BarChart3, TrendingDown, TrendingUp, X } from 'lucide-react'
import { useState } from 'react'
import type { Match, OddsFormat } from '../types'
import { formatOdds } from '../utils/odds'

interface MatchDetailDrawerProps {
  match: Match | null
  onClose: () => void
  oddsFormat: OddsFormat
  selectedKeys: Set<string>
  onTogglePick: (match: Match, marketId: string, optionId: string) => void
}

type CategoryFilter = 'all' | 'main' | 'totals' | 'handicap' | 'props'

export function MatchDetailDrawer({
  match,
  onClose,
  oddsFormat,
  selectedKeys,
  onTogglePick,
}: MatchDetailDrawerProps) {
  const [category, setCategory] = useState<CategoryFilter>('all')

  const filteredMarkets = match
    ? category === 'all'
      ? match.markets
      : match.markets.filter((m) => m.category === category)
    : []

  const categories: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: 'All Markets' },
    { id: 'main', label: 'Main' },
    { id: 'totals', label: 'Totals' },
    { id: 'handicap', label: 'Handicap' },
    { id: 'props', label: 'Props' },
  ]

  return (
    <AnimatePresence>
      {match && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-lg flex-col border-l border-white/[0.08] bg-[#0C111A] shadow-2xl"
          >
            {/* Header */}
            <div className="relative overflow-hidden border-b border-white/[0.06] p-5">
              <div
                className="pointer-events-none absolute -left-16 -top-16 h-40 w-40 rounded-full opacity-20 blur-3xl"
                style={{ backgroundColor: match.home.color }}
              />
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-20 blur-3xl"
                style={{ backgroundColor: match.away.color }}
              />

              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs">
                  {match.isLive ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 px-2.5 py-0.5 font-bold uppercase tracking-wider text-rose-300">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose-400" />
                      Live • {match.statusText}
                    </span>
                  ) : (
                    <span className="rounded-full bg-white/[0.08] px-2.5 py-0.5 font-semibold text-slate-300">
                      {match.statusText}
                    </span>
                  )}
                  <span className="text-slate-400">{match.league}</span>
                </div>
                <button
                  onClick={onClose}
                  className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/[0.06] text-slate-300 transition hover:bg-white/[0.12] hover:text-white"
                  aria-label="Close match details"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scoreboard */}
              <div className="relative mt-5 flex items-center justify-between gap-4">
                <div className="flex flex-1 flex-col items-center gap-2 text-center">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-black shadow-lg ring-1 ring-white/20"
                    style={{ backgroundColor: match.home.color, color: match.home.accent }}
                  >
                    {match.home.short}
                  </div>
                  <div className="font-display text-sm font-bold text-white">
                    {match.home.name}
                  </div>
                </div>

                <div className="flex flex-col items-center">
                  {match.isLive && match.home.score !== undefined && match.away.score !== undefined ? (
                    <div className="flex items-center gap-2 font-mono text-3xl font-bold text-white tabular-nums">
                      <span>{match.home.score}</span>
                      <span className="text-slate-600">:</span>
                      <span>{match.away.score}</span>
                    </div>
                  ) : (
                    <span className="rounded-lg bg-white/[0.06] px-2.5 py-1 text-xs font-bold tracking-widest text-slate-300">
                      VS
                    </span>
                  )}
                  <span className="mt-1 text-[10px] font-medium text-slate-500">
                    Win Prob {match.winProb[0]}% / {match.winProb[2]}%
                  </span>
                </div>

                <div className="flex flex-1 flex-col items-center gap-2 text-center">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-black shadow-lg ring-1 ring-white/20"
                    style={{ backgroundColor: match.away.color, color: match.away.accent }}
                  >
                    {match.away.short}
                  </div>
                  <div className="font-display text-sm font-bold text-white">
                    {match.away.name}
                  </div>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {/* Live Stats */}
              {match.stats && match.stats.length > 0 && (
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <BarChart3 className="h-3.5 w-3.5 text-emerald-400" />
                    Match Momentum & Stats
                  </div>
                  <div className="space-y-3">
                    {match.stats.map((stat) => {
                      const total = stat.home + stat.away || 1
                      const homePct = Math.round((stat.home / total) * 100)
                      return (
                        <div key={stat.label} className="space-y-1">
                          <div className="flex items-center justify-between text-xs tabular-nums">
                            <span className="font-mono font-bold text-white">
                              {stat.home}
                              {stat.unit ?? ''}
                            </span>
                            <span className="text-slate-400">{stat.label}</span>
                            <span className="font-mono font-bold text-white">
                              {stat.away}
                              {stat.unit ?? ''}
                            </span>
                          </div>
                          <div className="flex h-1.5 gap-1 overflow-hidden rounded-full bg-white/[0.05]">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${homePct}%` }}
                              transition={{ duration: 0.5 }}
                              className="h-full rounded-l-full"
                              style={{ backgroundColor: match.home.color }}
                            />
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${100 - homePct}%` }}
                              transition={{ duration: 0.5 }}
                              className="h-full rounded-r-full"
                              style={{ backgroundColor: match.away.color }}
                            />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Market Category Filter */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setCategory(cat.id)}
                    className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      category === cat.id
                        ? 'bg-emerald-400 text-slate-950'
                        : 'bg-white/[0.05] text-slate-400 hover:bg-white/[0.09] hover:text-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Markets List */}
              <div className="space-y-3">
                {filteredMarkets.map((market) => (
                  <div
                    key={market.id}
                    className="rounded-2xl border border-white/[0.06] bg-[#121926] p-4"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-sm font-semibold text-white">{market.name}</span>
                      <span className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wider text-slate-500">
                        <Activity className="h-3 w-3 text-emerald-400/70" />
                        {market.category}
                      </span>
                    </div>
                    <div
                      className={`grid gap-2 ${
                        market.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
                      }`}
                    >
                      {market.options.map((opt) => {
                        const key = `${match.id}::${market.id}::${opt.id}`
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
                            whileTap={{ scale: 0.94 }}
                            onClick={() => onTogglePick(match, market.id, opt.id)}
                            className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-left transition ${flashClass} ${
                              isSelected
                                ? 'border-emerald-400 bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-400/20'
                                : 'border-white/[0.08] bg-white/[0.03] text-white hover:border-emerald-400/40 hover:bg-white/[0.07]'
                            }`}
                          >
                            <span
                              className={`truncate text-xs font-medium ${
                                isSelected ? 'text-slate-900' : 'text-slate-300'
                              }`}
                            >
                              {opt.label}
                            </span>
                            <span className="ml-2 flex shrink-0 items-center gap-0.5 font-mono text-xs font-bold tabular-nums">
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
                ))}

                {filteredMarkets.length === 0 && (
                  <div className="rounded-2xl border border-dashed border-white/[0.08] p-8 text-center text-sm text-slate-500">
                    No markets in this category.
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
