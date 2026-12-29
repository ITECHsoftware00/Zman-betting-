import { motion } from 'framer-motion'
import { Flame, ShieldCheck, Star, Zap } from 'lucide-react'
import { SPORTS } from '../data/matches'
import type { SportId } from '../types'

interface SidebarProps {
  selectedSport: SportId
  onSelectSport: (sport: SportId) => void
  counts: Record<SportId, number>
  liveCount: number
  favoritesCount: number
  onlyFavorites: boolean
  onToggleFavorites: () => void
  onlyLive: boolean
  onToggleLive: () => void
  onOpenPromos: () => void
  parlayBoostActive: boolean
}

export function Sidebar({
  selectedSport,
  onSelectSport,
  counts,
  liveCount,
  favoritesCount,
  onlyFavorites,
  onToggleFavorites,
  onlyLive,
  onToggleLive,
  onOpenPromos,
  parlayBoostActive,
}: SidebarProps) {
  return (
    <aside className="hidden w-[228px] shrink-0 lg:block">
      <div className="sticky top-[80px] space-y-5">
        {/* Quick Filters */}
        <div className="rounded-2xl border border-white/[0.06] bg-[#0E131B]/80 p-3">
          <div className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Quick Access
          </div>
          <div className="space-y-1">
            <button
              onClick={onToggleLive}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition ${
                onlyLive
                  ? 'bg-rose-500/15 text-rose-300 ring-1 ring-rose-500/30'
                  : 'text-slate-300 hover:bg-white/[0.04]'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500" />
                </span>
                Live Now
              </span>
              <span className="rounded-md bg-rose-500/20 px-1.5 py-0.5 text-[11px] font-bold text-rose-300 tabular-nums">
                {liveCount}
              </span>
            </button>

            <button
              onClick={onToggleFavorites}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition ${
                onlyFavorites
                  ? 'bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/30'
                  : 'text-slate-300 hover:bg-white/[0.04]'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Star
                  className={`h-4 w-4 ${
                    onlyFavorites ? 'fill-amber-400 text-amber-400' : 'text-slate-400'
                  }`}
                />
                Favorites
              </span>
              <span className="rounded-md bg-white/[0.06] px-1.5 py-0.5 text-[11px] font-semibold text-slate-300 tabular-nums">
                {favoritesCount}
              </span>
            </button>
          </div>
        </div>

        {/* Sports Menu */}
        <div className="rounded-2xl border border-white/[0.06] bg-[#0E131B]/80 p-3">
          <div className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Sports
          </div>
          <div className="space-y-1">
            {SPORTS.map((sport) => {
              const isSelected = selectedSport === sport.id && !onlyFavorites
              return (
                <button
                  key={sport.id}
                  onClick={() => onSelectSport(sport.id)}
                  className={`relative flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition ${
                    isSelected ? 'text-white' : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="sidebar-sport-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-400/15 to-transparent ring-1 ring-emerald-400/25"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2.5">
                    <span className="text-base leading-none">{sport.emoji}</span>
                    <span>{sport.label}</span>
                  </span>
                  <span
                    className={`relative z-10 text-xs tabular-nums ${
                      isSelected ? 'font-bold text-emerald-400' : 'text-slate-500'
                    }`}
                  >
                    {counts[sport.id] ?? 0}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Boost Promo Mini Card */}
        <button
          onClick={onOpenPromos}
          className="group relative w-full overflow-hidden rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-500/15 via-[#101A24] to-[#0E131B] p-4 text-left transition hover:border-emerald-400/40"
        >
          <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-emerald-400/20 blur-2xl transition group-hover:bg-emerald-400/30" />
          <div className="relative">
            <div className="mb-2 inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
              {parlayBoostActive ? <Zap className="h-3 w-3" /> : <Flame className="h-3 w-3" />}
              {parlayBoostActive ? 'Boost Active' : 'Daily Boost'}
            </div>
            <div className="font-display text-sm font-bold text-white">
              +20% Parlay Boost
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              {parlayBoostActive
                ? 'Applied automatically to 2+ leg combos in your slip.'
                : 'Stack 2 or more picks and unlock extra demo payout.'}
            </p>
          </div>
        </button>

        {/* Demo Disclaimer */}
        <div className="flex items-start gap-2 rounded-xl border border-white/[0.05] bg-white/[0.02] px-3 py-2.5 text-[11px] leading-relaxed text-slate-500">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400/70" />
          <span>Play-money simulator only. No real currency or deposits.</span>
        </div>
      </div>
    </aside>
  )
}
