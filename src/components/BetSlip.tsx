import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  Loader2,
  ReceiptText,
  Sparkles,
  Trash2,
  X,
  Zap,
} from 'lucide-react'
import { useState } from 'react'
import type { BetSelection, OddsFormat } from '../types'
import { formatCurrency, formatOdds } from '../utils/odds'

interface BetSlipProps {
  selections: BetSelection[]
  mode: 'single' | 'parlay'
  onModeChange: (mode: 'single' | 'parlay') => void
  singleStakes: Record<string, string>
  onSingleStakeChange: (key: string, val: string) => void
  parlayStake: string
  onParlayStakeChange: (val: string) => void
  balance: number
  oddsFormat: OddsFormat
  parlayBoostActive: boolean
  onRemove: (key: string) => void
  onClearAll: () => void
  onPlaceBet: () => Promise<boolean>
  isMobileDrawer?: boolean
  onCloseMobile?: () => void
}

const QUICK_STAKES = [10, 25, 50, 100]

export function BetSlip({
  selections,
  mode,
  onModeChange,
  singleStakes,
  onSingleStakeChange,
  parlayStake,
  onParlayStakeChange,
  balance,
  oddsFormat,
  parlayBoostActive,
  onRemove,
  onClearAll,
  onPlaceBet,
  isMobileDrawer = false,
  onCloseMobile,
}: BetSlipProps) {
  const [placing, setPlacing] = useState(false)
  const [successPulse, setSuccessPulse] = useState(false)

  const parlayRawOdds = selections.reduce((acc, s) => acc * s.odds, 1)
  const eligibleForBoost = mode === 'parlay' && parlayBoostActive && selections.length >= 2
  const boostPct = eligibleForBoost ? 20 : 0
  const boostedParlayOdds = eligibleForBoost ? 1 + (parlayRawOdds - 1) * 1.2 : parlayRawOdds

  const totalStake =
    mode === 'parlay'
      ? Math.max(0, parseFloat(parlayStake) || 0)
      : selections.reduce((sum, s) => sum + Math.max(0, parseFloat(singleStakes[s.key] || '0') || 0), 0)

  const potentialPayout =
    mode === 'parlay'
      ? totalStake * boostedParlayOdds
      : selections.reduce(
          (sum, s) => sum + Math.max(0, parseFloat(singleStakes[s.key] || '0') || 0) * s.odds,
          0
        )

  const insufficientBalance = totalStake > balance
  const canPlace = selections.length > 0 && totalStake > 0 && !insufficientBalance && !placing

  const handleSubmit = async () => {
    if (!canPlace) return
    setPlacing(true)
    const ok = await onPlaceBet()
    setPlacing(false)
    if (ok) {
      setSuccessPulse(true)
      setTimeout(() => setSuccessPulse(false), 1800)
    }
  }

  return (
    <div
      className={`flex flex-col rounded-2xl border border-white/[0.08] bg-[#0F151F]/95 shadow-2xl ${
        isMobileDrawer ? 'h-full rounded-none border-0' : 'sticky top-[80px] max-h-[calc(100vh-100px)]'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3.5">
        <div className="flex items-center gap-2">
          <ReceiptText className="h-4 w-4 text-emerald-400" />
          <h2 className="font-display text-sm font-bold text-white">Bet Slip</h2>
          <motion.span
            key={selections.length}
            initial={{ scale: 0.7 }}
            animate={{ scale: 1 }}
            className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-emerald-400/20 px-1.5 text-[11px] font-bold text-emerald-300 tabular-nums"
          >
            {selections.length}
          </motion.span>
        </div>

        <div className="flex items-center gap-2">
          {selections.length > 0 && (
            <button
              onClick={onClearAll}
              className="flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-slate-400 transition hover:bg-white/[0.06] hover:text-rose-400"
            >
              <Trash2 className="h-3 w-3" />
              Clear
            </button>
          )}
          {isMobileDrawer && onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/[0.06] text-slate-300"
              aria-label="Close bet slip"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="px-4 pt-3">
        <div className="relative grid grid-cols-2 rounded-xl bg-white/[0.04] p-1">
          {(['single', 'parlay'] as const).map((m) => {
            const active = mode === m
            return (
              <button
                key={m}
                onClick={() => onModeChange(m)}
                className={`relative z-10 rounded-lg py-1.5 text-xs font-semibold capitalize transition ${
                  active ? 'text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={isMobileDrawer ? 'slip-mode-mobile' : 'slip-mode-desktop'}
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-emerald-400 shadow-sm"
                  />
                )}
                {m === 'parlay' ? 'Parlay (Combo)' : 'Single'}
              </button>
            )
          })}
        </div>
      </div>

      {/* Selections List */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2.5">
        <AnimatePresence mode="popLayout">
          {successPulse ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-400/10 py-10 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-400/40"
              >
                <CheckCircle2 className="h-6 w-6" />
              </motion.div>
              <div className="font-display text-base font-bold text-white">Bet Placed!</div>
              <p className="mt-1 text-xs text-emerald-200/80">
                Track it live inside <span className="font-semibold text-white">My Bets</span>.
              </p>
            </motion.div>
          ) : selections.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.08] py-12 px-4 text-center"
            >
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.04] text-slate-500">
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="text-sm font-semibold text-slate-300">Your slip is empty</div>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                Tap any odds button to add a selection or build a parlay combo.
              </p>
            </motion.div>
          ) : (
            selections.map((sel) => {
              const driftUp = sel.prevOdds !== undefined && sel.odds > sel.prevOdds
              const driftDown = sel.prevOdds !== undefined && sel.odds < sel.prevOdds
              return (
                <motion.div
                  key={sel.key}
                  layout
                  initial={{ opacity: 0, x: 18, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -18, scale: 0.94 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        {sel.isLive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                        )}
                        <span className="truncate text-xs font-bold text-white">
                          {sel.optionLabel}
                        </span>
                      </div>
                      <div className="mt-0.5 truncate text-[11px] text-slate-400">
                        {sel.marketName}
                      </div>
                      <div className="mt-0.5 truncate text-[10px] text-slate-500">
                        {sel.matchTitle}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-lg px-2 py-0.5 font-mono text-xs font-bold tabular-nums ${
                          driftUp
                            ? 'bg-emerald-400/20 text-emerald-300'
                            : driftDown
                            ? 'bg-rose-500/20 text-rose-300'
                            : 'bg-white/[0.06] text-emerald-400'
                        }`}
                      >
                        {formatOdds(sel.odds, oddsFormat)}
                      </span>
                      <button
                        onClick={() => onRemove(sel.key)}
                        className="text-slate-500 transition hover:text-rose-400"
                        aria-label={`Remove ${sel.optionLabel}`}
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Single Mode Stake Input */}
                  {mode === 'single' && (
                    <div className="mt-2.5 flex items-center gap-2">
                      <div className="relative flex-1">
                        <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-500">
                          $
                        </span>
                        <input
                          type="number"
                          min="0"
                          step="any"
                          value={singleStakes[sel.key] ?? ''}
                          onChange={(e) => onSingleStakeChange(sel.key, e.target.value)}
                          placeholder="0.00"
                          className="h-8 w-full rounded-lg border border-white/[0.08] bg-[#0B1018] pl-6 pr-2 font-mono text-xs font-semibold text-white tabular-nums focus:border-emerald-400/50 focus:outline-none"
                        />
                      </div>
                      <span className="text-[11px] text-slate-400 tabular-nums">
                        Est:{' '}
                        <span className="font-mono font-semibold text-emerald-300">
                          {formatCurrency(
                            Math.max(0, parseFloat(singleStakes[sel.key] || '0') || 0) * sel.odds
                          )}
                        </span>
                      </span>
                    </div>
                  )}
                </motion.div>
              )
            })
          )}
        </AnimatePresence>
      </div>

      {/* Footer Summary */}
      <div className="border-t border-white/[0.06] p-4 space-y-3 bg-[#0C1119]/90 rounded-b-2xl">
        {/* Parlay Stake Input */}
        {mode === 'parlay' && selections.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Combo Stake</span>
              <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                Avail: {formatCurrency(balance)}
              </span>
            </div>
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-500">
                $
              </span>
              <input
                type="number"
                min="0"
                step="any"
                value={parlayStake}
                onChange={(e) => onParlayStakeChange(e.target.value)}
                placeholder="25.00"
                className="h-10 w-full rounded-xl border border-white/[0.1] bg-[#080B10] pl-7 pr-3 font-mono text-sm font-bold text-white tabular-nums focus:border-emerald-400/50 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {QUICK_STAKES.map((amt) => (
                <button
                  key={amt}
                  onClick={() => onParlayStakeChange(String(amt))}
                  className="rounded-lg border border-white/[0.07] bg-white/[0.03] py-1 text-[11px] font-semibold text-slate-300 transition hover:border-emerald-400/40 hover:text-emerald-300 tabular-nums"
                >
                  ${amt}
                </button>
              ))}
              <button
                onClick={() => onParlayStakeChange(String(Math.floor(balance)))}
                className="rounded-lg border border-emerald-400/20 bg-emerald-400/10 py-1 text-[11px] font-bold text-emerald-300 transition hover:bg-emerald-400/20"
              >
                Max
              </button>
            </div>
          </div>
        )}

        {/* Parlay Boost Banner */}
        {eligibleForBoost && (
          <div className="flex items-center justify-between rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-3 py-2 text-xs">
            <span className="flex items-center gap-1.5 font-semibold text-emerald-300">
              <Zap className="h-3.5 w-3.5 fill-emerald-400 text-emerald-400" />
              Parlay Boost Applied
            </span>
            <span className="font-mono font-bold text-emerald-300">+{boostPct}%</span>
          </div>
        )}

        {/* Totals */}
        <div className="space-y-1.5 text-xs">
          {mode === 'parlay' && selections.length > 0 && (
            <div className="flex items-center justify-between text-slate-400">
              <span>Total Odds</span>
              <span className="font-mono font-bold text-white tabular-nums">
                {formatOdds(boostedParlayOdds, oddsFormat)}
              </span>
            </div>
          )}
          <div className="flex items-center justify-between text-slate-400">
            <span>Total Stake</span>
            <span className="font-mono font-semibold text-slate-200 tabular-nums">
              {formatCurrency(totalStake)}
            </span>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-white/[0.06]">
            <span className="text-xs font-semibold text-slate-300">Potential Payout</span>
            <motion.span
              key={potentialPayout.toFixed(2)}
              initial={{ scale: 1.08, color: '#10F48B' }}
              animate={{ scale: 1, color: '#34D399' }}
              transition={{ duration: 0.2 }}
              className="font-mono text-base font-bold tabular-nums"
            >
              {formatCurrency(potentialPayout)}
            </motion.span>
          </div>
        </div>

        {insufficientBalance && (
          <div className="rounded-lg bg-rose-500/15 px-3 py-1.5 text-center text-[11px] font-medium text-rose-300">
            Insufficient play balance. Tap your wallet to top up.
          </div>
        )}

        <motion.button
          whileTap={canPlace ? { scale: 0.97 } : undefined}
          disabled={!canPlace}
          onClick={handleSubmit}
          className={`btn-shimmer flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold transition ${
            canPlace
              ? 'bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-400/25 hover:bg-emerald-300'
              : 'cursor-not-allowed bg-white/[0.06] text-slate-500'
          }`}
        >
          {placing ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Confirming...
            </>
          ) : (
            <span>
              {selections.length === 0
                ? 'Select Odds to Bet'
                : `Place ${mode === 'parlay' ? 'Parlay' : 'Bet'} • ${formatCurrency(totalStake)}`}
            </span>
          )}
        </motion.button>
      </div>
    </div>
  )
}
