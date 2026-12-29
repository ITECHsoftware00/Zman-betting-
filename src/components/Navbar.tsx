import { motion } from 'framer-motion'
import {
  Flame,
  Gift,
  ReceiptText,
  Search,
  Sparkles,
  Trophy,
  Wallet,
  X,
} from 'lucide-react'
import type { NavTab, OddsFormat } from '../types'
import { formatCurrency } from '../utils/odds'

interface NavbarProps {
  activeTab: NavTab
  onTabChange: (tab: NavTab) => void
  searchQuery: string
  onSearchChange: (q: string) => void
  balance: number
  onOpenWallet: () => void
  oddsFormat: OddsFormat
  onToggleOddsFormat: () => void
  slipCount: number
  openBetsCount: number
  liveCount: number
  onOpenMobileSlip: () => void
}

const NAV_ITEMS: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'sports', label: 'Sports', icon: Trophy },
  { id: 'live', label: 'Live', icon: Flame },
  { id: 'mybets', label: 'My Bets', icon: ReceiptText },
  { id: 'promos', label: 'Promos', icon: Gift },
]

export function Navbar({
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  balance,
  onOpenWallet,
  oddsFormat,
  onToggleOddsFormat,
  slipCount,
  openBetsCount,
  liveCount,
  onOpenMobileSlip,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#080B10]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-3 px-4 lg:px-6">
        {/* Logo */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => onTabChange('sports')}
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-slate-950 shadow-lg shadow-emerald-500/25 transition-transform group-hover:scale-105">
              <Sparkles className="h-5 w-5 fill-slate-950" />
            </div>
            <div className="flex flex-col text-left leading-none">
              <span className="font-display text-lg font-bold tracking-tight text-white">
                ZMAN<span className="text-emerald-400">.</span>
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Sportsbook
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = activeTab === id
              return (
                <button
                  key={id}
                  onClick={() => onTabChange(id)}
                  className={`relative flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-white/[0.08] ring-1 ring-white/[0.08]"
                    />
                  )}
                  <Icon
                    className={`relative z-10 h-4 w-4 ${
                      id === 'live'
                        ? isActive
                          ? 'text-rose-400'
                          : 'text-rose-500/80'
                        : isActive
                        ? 'text-emerald-400'
                        : ''
                    }`}
                  />
                  <span className="relative z-10">{label}</span>
                  {id === 'live' && liveCount > 0 && (
                    <span className="relative z-10 flex h-4 min-w-[18px] items-center justify-center rounded-full bg-rose-500/20 px-1 text-[10px] font-bold text-rose-400">
                      {liveCount}
                    </span>
                  )}
                  {id === 'mybets' && openBetsCount > 0 && (
                    <span className="relative z-10 flex h-4 min-w-[18px] items-center justify-center rounded-full bg-emerald-400/20 px-1 text-[10px] font-bold text-emerald-300">
                      {openBetsCount}
                    </span>
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Search */}
        <div className="relative hidden max-w-xs flex-1 lg:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search teams, leagues..."
            className="h-9 w-full rounded-xl border border-white/[0.07] bg-white/[0.03] pl-9 pr-8 text-sm text-slate-100 placeholder-slate-500 transition focus:border-emerald-400/40 focus:bg-white/[0.06] focus:outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleOddsFormat}
            title="Switch odds format"
            className="hidden h-9 items-center gap-1 rounded-xl border border-white/[0.07] bg-white/[0.03] px-2.5 text-xs font-semibold text-slate-300 transition hover:bg-white/[0.07] sm:flex"
          >
            <span className="text-slate-500">ODDS:</span>
            <span className="text-emerald-400 uppercase">{oddsFormat === 'decimal' ? 'DEC' : 'US'}</span>
          </button>

          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={onOpenWallet}
            className="flex h-9 items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-400/10 pl-3 pr-2 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-400/20"
          >
            <Wallet className="h-4 w-4 text-emerald-400" />
            <span className="tabular-nums font-mono text-xs sm:text-sm">
              {formatCurrency(balance)}
            </span>
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-emerald-400 text-xs font-bold text-slate-950">
              +
            </span>
          </motion.button>

          {/* Mobile Bet Slip Trigger */}
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={onOpenMobileSlip}
            className="relative flex h-9 items-center gap-1.5 rounded-xl border border-white/[0.1] bg-white/[0.06] px-3 text-xs font-semibold text-white xl:hidden"
          >
            <ReceiptText className="h-4 w-4 text-emerald-400" />
            <span className="hidden sm:inline">Slip</span>
            {slipCount > 0 && (
              <motion.span
                key={slipCount}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                className="flex h-4 min-w-[18px] items-center justify-center rounded-full bg-emerald-400 px-1 text-[10px] font-bold text-slate-950"
              >
                {slipCount}
              </motion.span>
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Nav Strip */}
      <div className="flex items-center justify-around border-t border-white/[0.05] px-2 py-1.5 md:hidden">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id
          return (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
                isActive ? 'bg-white/[0.08] text-white' : 'text-slate-400'
              }`}
            >
              <Icon className={`h-3.5 w-3.5 ${id === 'live' ? 'text-rose-400' : isActive ? 'text-emerald-400' : ''}`} />
              <span>{label}</span>
              {id === 'live' && liveCount > 0 && (
                <span className="text-[10px] font-bold text-rose-400">{liveCount}</span>
              )}
            </button>
          )
        })}
      </div>
    </header>
  )
}
