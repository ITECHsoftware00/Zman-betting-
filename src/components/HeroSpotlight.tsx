import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Eye, TrendingDown, TrendingUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { Match, OddsFormat } from '../types'
import { formatOdds } from '../utils/odds'

interface HeroSpotlightProps {
  matches: Match[]
  oddsFormat: OddsFormat
  selectedKeys: Set<string>
  onTogglePick: (match: Match, marketId: string, optionId: string) => void
  onOpenMatch: (match: Match) => void
}

export function HeroSpotlight({
  matches,
  oddsFormat,
  selectedKeys,
  onTogglePick,
  onOpenMatch,
}: HeroSpotlightProps) {
  const [index, setIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const featured = matches.filter((m) => m.isFeatured)
  const list = featured.length > 0 ? featured : matches.slice(0, 3)

  useEffect(() => {
    if (isPaused || list.length <= 1) return
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % list.length)
    }, 6500)
    return () => clearInterval(t)
  }, [isPaused, list.length])

  if (list.length === 0) return null
  const match = list[index % list.length]
  const mainMarket = match.markets[0]

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0F151F]"
    >
      {/* Dynamic Ambient Background Glow */}
      <div
        className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl transition-colors duration-700"
        style={{ backgroundColor: match.home.color }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full opacity-25 blur-3xl transition-colors duration-700"
        style={{ backgroundColor: match.away.color }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1018]/90 via-[#0F151F]/60 to-transparent" />

      <div className="relative p-5 sm:p-7">
        {/* Top Meta Row */}
        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {match.isLive ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-rose-300 ring-1 ring-rose-500/30">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-80" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500" />
                </span>
                Live • {match.statusText}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-300 ring-1 ring-emerald-400/25">
                Featured • {match.statusText}
              </span>
            )}
            <span className="text-xs font-medium text-slate-400">
              {match.league} · {match.country}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {match.viewers && (
              <span className="hidden items-center gap-1 rounded-full bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-slate-300 sm:inline-flex tabular-nums">
                <Eye className="h-3 w-3 text-emerald-400" />
                {match.viewers.toLocaleString()}
              </span>
            )}
            {list.length > 1 && (
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setIndex((i) => (i - 1 + list.length) % list.length)}
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-slate-300 transition hover:bg-white/[0.1]"
                  aria-label="Previous featured match"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setIndex((i) => (i + 1) % list.length)}
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-slate-300 transition hover:bg-white/[0.1]"
                  aria-label="Next featured match"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={match.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"
          >
            {/* Matchup Scoreboard */}
            <button
              onClick={() => onOpenMatch(match)}
              className="group flex flex-1 items-center justify-between gap-4 text-left sm:justify-start sm:gap-8"
            >
              {/* Home Team */}
              <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-3.5">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-black shadow-lg ring-1 ring-white/20 transition-transform group-hover:scale-105 sm:h-14 sm:w-14 sm:text-base"
                  style={{ backgroundColor: match.home.color, color: match.home.accent }}
                >
                  {match.home.short}
                </div>
                <div className="text-center sm:text-left">
                  <div className="font-display text-sm font-bold text-white sm:text-lg">
                    {match.home.name}
                  </div>
                  <div className="text-[11px] font-medium text-slate-400">
                    Home · {match.winProb[0]}% win
                  </div>
                </div>
              </div>

              {/* Score / VS */}
              <div className="flex flex-col items-center">
                {match.isLive && match.home.score !== undefined && match.away.score !== undefined ? (
                  <div className="flex items-center gap-2.5 font-mono text-2xl font-bold text-white tabular-nums sm:text-4xl">
                    <motion.span
                      key={`h-${match.home.score}`}
                      initial={{ scale: 1.35, color: '#10F48B' }}
                      animate={{ scale: 1, color: '#FFFFFF' }}
                      transition={{ duration: 0.5 }}
                    >
                      {match.home.score}
                    </motion.span>
                    <span className="text-slate-600">:</span>
                    <motion.span
                      key={`a-${match.away.score}`}
                      initial={{ scale: 1.35, color: '#10F48B' }}
                      animate={{ scale: 1, color: '#FFFFFF' }}
                      transition={{ duration: 0.5 }}
                    >
                      {match.away.score}
                    </motion.span>
                  </div>
                ) : (
                  <span className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 py-1 font-display text-xs font-bold tracking-widest text-slate-300">
                    VS
                  </span>
                )}
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-400/80 group-hover:text-emerald-300">
                  {match.markets.length} Markets →
                </span>
              </div>

              {/* Away Team */}
              <div className="flex flex-col items-center gap-2 sm:flex-row-reverse sm:gap-3.5 sm:text-right">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-black shadow-lg ring-1 ring-white/20 transition-transform group-hover:scale-105 sm:h-14 sm:w-14 sm:text-base"
                  style={{ backgroundColor: match.away.color, color: match.away.accent }}
                >
                  {match.away.short}
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-white sm:text-lg">
                    {match.away.name}
                  </div>
                  <div className="text-[11px] font-medium text-slate-400">
                    Away · {match.winProb[2]}% win
                  </div>
                </div>
              </div>
            </button>

            {/* Quick Odds Pills */}
            <div className="flex flex-col gap-2 lg:min-w-[310px]">
              <div className="flex items-center justify-between text-[11px] font-medium text-slate-400">
                <span>{mainMarket.name}</span>
                <span>1-Click Bet</span>
              </div>
              <div
                className={`grid gap-2 ${
                  mainMarket.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
                }`}
              >
                {mainMarket.options.map((opt) => {
                  const pickKey = `${match.id}::${mainMarket.id}::${opt.id}`
                  const isSelected = selectedKeys.has(pickKey)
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
                      onClick={() => onTogglePick(match, mainMarket.id, opt.id)}
                      className={`flex flex-col items-center justify-center rounded-2xl border px-3 py-2.5 transition ${flashClass} ${
                        isSelected
                          ? 'border-emerald-400 bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-400/25'
                          : 'border-white/[0.1] bg-white/[0.04] text-white hover:border-emerald-400/40 hover:bg-white/[0.08]'
                      }`}
                    >
                      <span
                        className={`text-[11px] font-medium ${
                          isSelected ? 'text-slate-900' : 'text-slate-400'
                        }`}
                      >
                        {opt.label}
                      </span>
                      <span className="mt-0.5 flex items-center gap-0.5 font-mono text-sm font-bold tabular-nums">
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
          </motion.div>
        </AnimatePresence>

        {/* Win Probability Bar + Dots */}
        <div className="mt-5 flex items-center gap-4">
          <div className="flex h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              className="h-full"
              animate={{ width: `${match.winProb[0]}%` }}
              transition={{ duration: 0.6 }}
              style={{ backgroundColor: match.home.color }}
            />
            {match.winProb[1] > 0 && (
              <motion.div
                className="h-full bg-slate-500/70"
                animate={{ width: `${match.winProb[1]}%` }}
                transition={{ duration: 0.6 }}
              />
            )}
            <motion.div
              className="h-full"
              animate={{ width: `${match.winProb[2]}%` }}
              transition={{ duration: 0.6 }}
              style={{ backgroundColor: match.away.color }}
            />
          </div>

          {list.length > 1 && (
            <div className="flex items-center gap-1.5">
              {list.map((m, i) => (
                <button
                  key={m.id}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index % list.length
                      ? 'w-6 bg-emerald-400'
                      : 'w-1.5 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
