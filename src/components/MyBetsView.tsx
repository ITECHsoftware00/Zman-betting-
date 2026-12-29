import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  Clock,
  Dices,
  ReceiptText,
  XCircle,
  Zap,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import type { OddsFormat, PlacedBet } from '../types'
import {
  calculateCashOutValue,
  formatCurrency,
  formatOdds,
  formatTimeAgo,
} from '../utils/odds'

interface MyBetsViewProps {
  bets: PlacedBet[]
  oddsFormat: OddsFormat
  onCashOut: (betId: string, amount: number) => void
  onSimulateSettle: (betId: string, won: boolean) => void
  onGoToSports: () => void
}

export function MyBetsView({
  bets,
  oddsFormat,
  onCashOut,
  onSimulateSettle,
  onGoToSports,
}: MyBetsViewProps) {
  const [filter, setFilter] = useState<'all' | 'open' | 'settled'>('all')
  const [, setTick] = useState(0)

  // Live refresh cashout quote subtly every 2s
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 2000)
    return () => clearInterval(id)
  }, [])

  const filtered = bets.filter((b) => {
    if (filter === 'open') return b.status === 'open'
    if (filter === 'settled') return b.status !== 'open'
    return true
  })

  const openCount = bets.filter((b) => b.status === 'open').length
  const totalWon = bets
    .filter((b) => b.status === 'won' || b.status === 'cashed_out')
    .reduce((sum, b) => sum + (b.settledAmount ?? 0), 0)

  return (
    <div className="space-y-5">
      {/* Header Summary */}
      <div className="flex flex-col gap-4 rounded-3xl border border-white/[0.06] bg-gradient-to-br from-[#131A26] to-[#0D121B] p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">My Bets</h1>
          <p className="mt-1 text-sm text-slate-400">
            Track open slips, test instant Cash-Out, or simulate match outcomes.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] px-4 py-2.5 text-center">
            <div className="text-[11px] font-medium text-slate-400">Open Slips</div>
            <div className="font-mono text-lg font-bold text-white tabular-nums">{openCount}</div>
          </div>
          <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-2.5 text-center">
            <div className="text-[11px] font-medium text-emerald-300/80">Total Returned</div>
            <div className="font-mono text-lg font-bold text-emerald-300 tabular-nums">
              {formatCurrency(totalWon)}
            </div>
          </div>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex items-center gap-2">
        {(['all', 'open', 'settled'] as const).map((tab) => {
          const active = filter === tab
          return (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`relative rounded-xl px-4 py-2 text-xs font-semibold capitalize transition ${
                active ? 'text-slate-950' : 'text-slate-400 hover:bg-white/[0.05] hover:text-white'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="mybets-filter"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-emerald-400"
                />
              )}
              {tab}
            </button>
          )
        })}
      </div>

      {/* Bets List */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/[0.08] bg-white/[0.01] py-16 text-center"
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.05] text-slate-500">
                <ReceiptText className="h-6 w-6" />
              </div>
              <div className="font-display text-base font-bold text-slate-200">
                No bets here yet
              </div>
              <p className="mt-1 max-w-xs text-xs text-slate-500">
                Pick live or upcoming odds from the Sportsbook to populate your slip.
              </p>
              <button
                onClick={onGoToSports}
                className="mt-4 rounded-xl bg-emerald-400 px-5 py-2 text-xs font-bold text-slate-950 transition hover:bg-emerald-300"
              >
                Explore Matches
              </button>
            </motion.div>
          ) : (
            filtered.map((bet) => {
              const cashOut = calculateCashOutValue(
                bet.stake,
                bet.status,
                bet.createdAt,
                bet.potentialPayout
              )
              return (
                <motion.div
                  key={bet.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="rounded-2xl border border-white/[0.07] bg-[#111722] p-4 sm:p-5"
                >
                  {/* Top Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-200">
                        {bet.mode === 'parlay' ? `Parlay (${bet.selections.length} legs)` : 'Single'}
                      </span>
                      {bet.boostPct > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-400/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                          <Zap className="h-3 w-3" />+{bet.boostPct}% Boost
                        </span>
                      )}
                      <span className="text-[11px] text-slate-500">{formatTimeAgo(bet.createdAt)}</span>
                    </div>

                    {bet.status === 'open' && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                        <Clock className="h-3 w-3" /> Open
                      </span>
                    )}
                    {bet.status === 'won' && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" /> Won
                      </span>
                    )}
                    {bet.status === 'cashed_out' && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-sky-400/20 px-2.5 py-0.5 text-[11px] font-bold text-sky-300">
                        <CheckCircle2 className="h-3 w-3" /> Cashed Out
                      </span>
                    )}
                    {bet.status === 'lost' && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/20 px-2.5 py-0.5 text-[11px] font-bold text-rose-300">
                        <XCircle className="h-3 w-3" /> Lost
                      </span>
                    )}
                  </div>

                  {/* Legs */}
                  <div className="my-3 space-y-2">
                    {bet.selections.map((sel) => (
                      <div key={sel.key} className="flex items-center justify-between text-xs">
                        <div>
                          <span className="font-semibold text-white">{sel.optionLabel}</span>
                          <span className="mx-1.5 text-slate-600">•</span>
                          <span className="text-slate-400">{sel.marketName}</span>
                          <div className="text-[11px] text-slate-500">{sel.matchTitle}</div>
                        </div>
                        <span className="font-mono font-bold text-emerald-400 tabular-nums">
                          {formatOdds(sel.odds, oddsFormat)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Numbers + Actions */}
                  <div className="flex flex-col gap-3 pt-3 border-t border-white/[0.06] sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-5 text-xs">
                      <div>
                        <div className="text-slate-500">Stake</div>
                        <div className="font-mono font-bold text-white tabular-nums">
                          {formatCurrency(bet.stake)}
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-500">Total Odds</div>
                        <div className="font-mono font-bold text-slate-200 tabular-nums">
                          {formatOdds(bet.totalOdds, oddsFormat)}
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-500">
                          {bet.status === 'open' ? 'Potential' : 'Return'}
                        </div>
                        <div
                          className={`font-mono font-bold tabular-nums ${
                            bet.status === 'lost' ? 'text-rose-400' : 'text-emerald-400'
                          }`}
                        >
                          {bet.status === 'open'
                            ? formatCurrency(bet.potentialPayout)
                            : formatCurrency(bet.settledAmount ?? 0)}
                        </div>
                      </div>
                    </div>

                    {bet.status === 'open' && (
                      <div className="flex flex-wrap items-center gap-2">
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          onClick={() => onCashOut(bet.id, cashOut)}
                          className="rounded-xl border border-sky-400/30 bg-sky-400/15 px-3.5 py-2 text-xs font-bold text-sky-300 transition hover:bg-sky-400/25 tabular-nums"
                        >
                          Cash Out {formatCurrency(cashOut)}
                        </motion.button>
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          onClick={() => onSimulateSettle(bet.id, Math.random() > 0.42)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-white/[0.05] px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/[0.1]"
                        >
                          <Dices className="h-3.5 w-3.5 text-emerald-400" />
                          Simulate Result
                        </motion.button>
                      </div>
                    )}
                  </div>
                </motion.div>
              )
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
