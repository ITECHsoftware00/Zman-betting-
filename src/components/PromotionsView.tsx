import { motion } from 'framer-motion'
import { Check, Gift, ShieldCheck, Sparkles, Zap } from 'lucide-react'

interface PromotionsViewProps {
  parlayBoostActive: boolean
  onToggleParlayBoost: () => void
  onClaimBonusCash: () => void
  bonusClaimed: boolean
}

export function PromotionsView({
  parlayBoostActive,
  onToggleParlayBoost,
  onClaimBonusCash,
  bonusClaimed,
}: PromotionsViewProps) {
  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-emerald-500/15 via-[#111A26] to-[#0C111B] p-7">
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="relative max-w-xl">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" />
            Demo Rewards Hub
          </div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Boost Your Virtual Slips
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Toggle interactive play-money boosts below to see them dynamically recalculate inside your Bet Slip.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Parlay Boost Card */}
        <motion.div
          whileHover={{ y: -2 }}
          className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111722] p-6"
        >
          <div>
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-400">
              <Zap className="h-5 w-5" />
            </div>
            <h2 className="font-display text-lg font-bold text-white">+20% Parlay Boost</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Build a combo with 2 or more legs and automatically boost the profit portion of your simulated payout by 20%.
            </p>
          </div>

          <button
            onClick={onToggleParlayBoost}
            className={`mt-6 flex h-10 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold transition ${
              parlayBoostActive
                ? 'border border-emerald-400/40 bg-emerald-400/15 text-emerald-300'
                : 'bg-emerald-400 text-slate-950 hover:bg-emerald-300'
            }`}
          >
            {parlayBoostActive ? (
              <>
                <Check className="h-4 w-4" /> Boost Active
              </>
            ) : (
              'Activate +20% Boost'
            )}
          </button>
        </motion.div>

        {/* Free Play Bonus Card */}
        <motion.div
          whileHover={{ y: -2 }}
          className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111722] p-6"
        >
          <div>
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-400/15 text-sky-400">
              <Gift className="h-5 w-5" />
            </div>
            <h2 className="font-display text-lg font-bold text-white">+$500 Welcome Reload</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Claim an instant virtual play-money reload to test higher stakes, multi-leg parlays, and dynamic cash-outs.
            </p>
          </div>

          <button
            disabled={bonusClaimed}
            onClick={onClaimBonusCash}
            className={`mt-6 flex h-10 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold transition ${
              bonusClaimed
                ? 'cursor-not-allowed border border-white/[0.08] bg-white/[0.04] text-slate-500'
                : 'bg-sky-400 text-slate-950 hover:bg-sky-300'
            }`}
          >
            {bonusClaimed ? (
              <>
                <Check className="h-4 w-4" /> Already Claimed
              </>
            ) : (
              'Claim $500 Demo Credit'
            )}
          </button>
        </motion.div>
      </div>

      <div className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-xs text-slate-400">
        <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
        <span>All promotions, odds, and credits in ZMAN are strictly simulated for UI/UX demonstration purposes.</span>
      </div>
    </div>
  )
}
