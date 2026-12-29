import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpDown, CheckCircle2, Flame, Search, Sparkles, Star } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { BetSlip } from './components/BetSlip'
import { HeroSpotlight } from './components/HeroSpotlight'
import { MatchCard } from './components/MatchCard'
import { MatchDetailDrawer } from './components/MatchDetailDrawer'
import { MyBetsView } from './components/MyBetsView'
import { Navbar } from './components/Navbar'
import { PromotionsView } from './components/PromotionsView'
import { Sidebar } from './components/Sidebar'
import { WalletModal } from './components/WalletModal'
import { INITIAL_MATCHES, SPORTS } from './data/matches'
import type {
  BetSelection,
  Match,
  NavTab,
  OddsFormat,
  PlacedBet,
  SportId,
  WalletTx,
} from './types'
import { formatCurrency } from './utils/odds'

const STORAGE_KEY = 'zman_sportsbook_v1'

interface PersistedState {
  balance: number
  bets: PlacedBet[]
  transactions: WalletTx[]
  favorites: string[]
  oddsFormat: OddsFormat
  parlayBoostActive: boolean
  bonusClaimed: boolean
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      return {
        balance: typeof parsed.balance === 'number' ? parsed.balance : 1000,
        bets: Array.isArray(parsed.bets) ? parsed.bets : [],
        transactions: Array.isArray(parsed.transactions) ? parsed.transactions : [],
        favorites: Array.isArray(parsed.favorites) ? parsed.favorites : ['m-ars-mci'],
        oddsFormat: parsed.oddsFormat === 'american' ? 'american' : 'decimal',
        parlayBoostActive: Boolean(parsed.parlayBoostActive ?? true),
        bonusClaimed: Boolean(parsed.bonusClaimed),
      }
    }
  } catch {
    // fallback to defaults
  }
  return {
    balance: 1000,
    bets: [],
    transactions: [
      {
        id: 'tx-welcome',
        type: 'deposit',
        label: 'Welcome Play-Money Credit',
        amount: 1000,
        timestamp: Date.now() - 1000 * 60 * 5,
      },
    ],
    favorites: ['m-ars-mci'],
    oddsFormat: 'decimal',
    parlayBoostActive: true,
    bonusClaimed: false,
  }
}

interface ToastItem {
  id: number
  message: string
  tone: 'emerald' | 'sky' | 'rose'
}

export function App() {
  const initial = useMemo(() => loadInitialState(), [])

  const [matches, setMatches] = useState<Match[]>(INITIAL_MATCHES)
  const [activeTab, setActiveTab] = useState<NavTab>('sports')
  const [selectedSport, setSelectedSport] = useState<SportId>('all')
  const [onlyLive, setOnlyLive] = useState(false)
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const [sortBy, setSortBy] = useState<'popular' | 'live' | 'odds'>('popular')
  const [searchQuery, setSearchQuery] = useState('')
  const [oddsFormat, setOddsFormat] = useState<OddsFormat>(initial.oddsFormat)
  const [favorites, setFavorites] = useState<string[]>(initial.favorites)

  const [balance, setBalance] = useState<number>(initial.balance)
  const [bets, setBets] = useState<PlacedBet[]>(initial.bets)
  const [transactions, setTransactions] = useState<WalletTx[]>(initial.transactions)
  const [parlayBoostActive, setParlayBoostActive] = useState(initial.parlayBoostActive)
  const [bonusClaimed, setBonusClaimed] = useState(initial.bonusClaimed)

  const [slipSelections, setSlipSelections] = useState<BetSelection[]>([])
  const [slipMode, setSlipMode] = useState<'single' | 'parlay'>('parlay')
  const [singleStakes, setSingleStakes] = useState<Record<string, string>>({})
  const [parlayStake, setParlayStake] = useState<string>('25')

  const [activeMatchId, setActiveMatchId] = useState<string | null>(null)
  const [walletOpen, setWalletOpen] = useState(false)
  const [mobileSlipOpen, setMobileSlipOpen] = useState(false)
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const pushToast = useCallback((message: string, tone: ToastItem['tone'] = 'emerald') => {
    const id = Date.now() + Math.random()
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3000)
  }, [])

  // Persist core demo state
  useEffect(() => {
    try {
      const payload: PersistedState = {
        balance,
        bets,
        transactions,
        favorites,
        oddsFormat,
        parlayBoostActive,
        bonusClaimed,
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    } catch {
      // ignore storage errors
    }
  }, [balance, bets, transactions, favorites, oddsFormat, parlayBoostActive, bonusClaimed])

  // Simulated Live Odds Feed (every 3.4s)
  useEffect(() => {
    const interval = setInterval(() => {
      setMatches((prev) => {
        const liveIndexes = prev
          .map((m, idx) => (m.isLive ? idx : -1))
          .filter((idx) => idx >= 0)
        if (liveIndexes.length === 0) return prev

        const targetIdx = liveIndexes[Math.floor(Math.random() * liveIndexes.length)]
        return prev.map((m, idx) => {
          if (idx !== targetIdx) {
            // clear old direction flashes
            return {
              ...m,
              markets: m.markets.map((mk) => ({
                ...mk,
                options: mk.options.map((op) =>
                  op.direction ? { ...op, direction: null } : op
                ),
              })),
            }
          }

          const mkIdx = 0
          const market = m.markets[mkIdx]
          const optIdx = Math.floor(Math.random() * market.options.length)
          const currentVal = market.options[optIdx].value
          const delta = (Math.random() > 0.5 ? 1 : -1) * (0.03 + Math.random() * 0.08)
          const nextVal = Math.max(1.08, Math.min(9.5, Number((currentVal + delta).toFixed(2))))
          const direction = nextVal > currentVal ? 'up' : nextVal < currentVal ? 'down' : null

          const nextMatch: Match = {
            ...m,
            markets: m.markets.map((mk, mi) =>
              mi !== mkIdx
                ? mk
                : {
                    ...mk,
                    options: mk.options.map((op, oi) =>
                      oi === optIdx
                        ? { ...op, value: nextVal, direction }
                        : op.direction
                        ? { ...op, direction: null }
                        : op
                    ),
                  }
            ),
          }
          return nextMatch
        })
      })
    }, 3400)

    return () => clearInterval(interval)
  }, [])

  // Sync live odds changes into Bet Slip selections
  useEffect(() => {
    if (slipSelections.length === 0) return
    setSlipSelections((prev) =>
      prev.map((sel) => {
        const match = matches.find((m) => m.id === sel.matchId)
        const market = match?.markets.find((mk) => mk.id === sel.marketId)
        const opt = market?.options.find((o) => o.id === sel.optionId)
        if (!opt || opt.value === sel.odds) return sel
        return { ...sel, prevOdds: sel.odds, odds: opt.value }
      })
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [matches])

  // Subtle live score tick every 18s
  useEffect(() => {
    const scoreTimer = setInterval(() => {
      setMatches((prev) => {
        const candidates = prev
          .map((m, i) => (m.isLive && m.home.score !== undefined ? i : -1))
          .filter((i) => i >= 0)
        if (candidates.length === 0) return prev
        const idx = candidates[Math.floor(Math.random() * candidates.length)]
        return prev.map((m, i) => {
          if (i !== idx) return m
          const isHome = Math.random() > 0.45
          const inc = m.sport === 'basketball' ? (Math.random() > 0.5 ? 2 : 3) : 1
          return {
            ...m,
            home: isHome ? { ...m.home, score: (m.home.score ?? 0) + inc } : m.home,
            away: !isHome ? { ...m.away, score: (m.away.score ?? 0) + inc } : m.away,
          }
        })
      })
    }, 18000)
    return () => clearInterval(scoreTimer)
  }, [])

  const activeMatch = useMemo(
    () => matches.find((m) => m.id === activeMatchId) ?? null,
    [matches, activeMatchId]
  )

  const selectedKeys = useMemo(
    () => new Set(slipSelections.map((s) => s.key)),
    [slipSelections]
  )

  const liveMatches = useMemo(() => matches.filter((m) => m.isLive), [matches])
  const openBetsCount = useMemo(() => bets.filter((b) => b.status === 'open').length, [bets])

  const sportCounts = useMemo(() => {
    const map: Record<SportId, number> = {
      all: matches.length,
      football: 0,
      basketball: 0,
      tennis: 0,
      mma: 0,
      esports: 0,
      f1: 0,
    }
    matches.forEach((m) => {
      map[m.sport] = (map[m.sport] ?? 0) + 1
    })
    return map
  }, [matches])

  const filteredMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const list = matches.filter((m) => {
      if (activeTab === 'live' && !m.isLive) return false
      if (onlyLive && !m.isLive) return false
      if (onlyFavorites && !favorites.includes(m.id)) return false
      if (selectedSport !== 'all' && m.sport !== selectedSport && !onlyFavorites) return false
      if (q) {
        const hay = `${m.home.name} ${m.away.name} ${m.league} ${m.country} ${m.sport}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })

    return [...list].sort((a, b) => {
      if (sortBy === 'live') {
        if (a.isLive !== b.isLive) return a.isLive ? -1 : 1
        return (b.viewers ?? 0) - (a.viewers ?? 0)
      }
      if (sortBy === 'odds') {
        const maxA = Math.max(...a.markets[0].options.map((o) => o.value))
        const maxB = Math.max(...b.markets[0].options.map((o) => o.value))
        return maxB - maxA
      }
      return (b.viewers ?? 0) - (a.viewers ?? 0)
    })
  }, [matches, activeTab, onlyLive, onlyFavorites, favorites, selectedSport, searchQuery, sortBy])

  const handleTogglePick = useCallback(
    (match: Match, marketId: string, optionId: string) => {
      const key = `${match.id}::${marketId}::${optionId}`
      setSlipSelections((prev) => {
        if (prev.some((s) => s.key === key)) {
          return prev.filter((s) => s.key !== key)
        }
        const market = match.markets.find((mk) => mk.id === marketId)
        const opt = market?.options.find((o) => o.id === optionId)
        if (!market || !opt) return prev

        // Replace existing pick from the exact same match+market
        const withoutSameMarket = prev.filter(
          (s) => !(s.matchId === match.id && s.marketId === marketId)
        )
        const next: BetSelection = {
          key,
          matchId: match.id,
          matchTitle: `${match.home.name} vs ${match.away.name}`,
          league: match.league,
          sport: match.sport,
          marketId: market.id,
          marketName: market.name,
          optionId: opt.id,
          optionLabel: opt.label,
          odds: opt.value,
          isLive: match.isLive,
        }
        setSingleStakes((st) => (st[key] ? st : { ...st, [key]: '20' }))
        return [...withoutSameMarket, next]
      })
    },
    []
  )

  const handleToggleFavorite = useCallback((matchId: string) => {
    setFavorites((prev) =>
      prev.includes(matchId) ? prev.filter((id) => id !== matchId) : [...prev, matchId]
    )
  }, [])

  const handlePlaceBet = useCallback(async (): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 550))

    if (slipMode === 'parlay') {
      const stake = Math.max(0, parseFloat(parlayStake) || 0)
      if (stake <= 0 || stake > balance || slipSelections.length === 0) return false

      const rawOdds = slipSelections.reduce((acc, s) => acc * s.odds, 1)
      const eligible = parlayBoostActive && slipSelections.length >= 2
      const boostPct = eligible ? 20 : 0
      const finalOdds = eligible ? 1 + (rawOdds - 1) * 1.2 : rawOdds
      const payout = Number((stake * finalOdds).toFixed(2))

      const newBet: PlacedBet = {
        id: `bet-${Date.now()}`,
        mode: 'parlay',
        selections: slipSelections,
        stake,
        totalOdds: Number(finalOdds.toFixed(2)),
        boostPct,
        potentialPayout: payout,
        status: 'open',
        createdAt: Date.now(),
      }
      setBets((prev) => [newBet, ...prev])
      setBalance((b) => Number((b - stake).toFixed(2)))
      setTransactions((prev) => [
        {
          id: `tx-${Date.now()}`,
          type: 'bet',
          label: `Parlay (${slipSelections.length} legs)`,
          amount: -stake,
          timestamp: Date.now(),
        },
        ...prev,
      ])
      setSlipSelections([])
      pushToast(`Parlay placed for ${formatCurrency(stake)}!`, 'emerald')
      return true
    } else {
      const activeItems = slipSelections
        .map((sel) => ({
          sel,
          stake: Math.max(0, parseFloat(singleStakes[sel.key] || '0') || 0),
        }))
        .filter((x) => x.stake > 0)

      const totalStake = activeItems.reduce((s, x) => s + x.stake, 0)
      if (activeItems.length === 0 || totalStake > balance) return false

      const createdBets: PlacedBet[] = activeItems.map(({ sel, stake }, idx) => ({
        id: `bet-${Date.now()}-${idx}`,
        mode: 'single',
        selections: [sel],
        stake,
        totalOdds: sel.odds,
        boostPct: 0,
        potentialPayout: Number((stake * sel.odds).toFixed(2)),
        status: 'open',
        createdAt: Date.now(),
      }))

      setBets((prev) => [...createdBets, ...prev])
      setBalance((b) => Number((b - totalStake).toFixed(2)))
      setTransactions((prev) => [
        {
          id: `tx-${Date.now()}`,
          type: 'bet',
          label: `${createdBets.length} Single Bet${createdBets.length > 1 ? 's' : ''}`,
          amount: -totalStake,
          timestamp: Date.now(),
        },
        ...prev,
      ])
      setSlipSelections([])
      pushToast(`Placed ${createdBets.length} bet${createdBets.length > 1 ? 's' : ''}!`, 'emerald')
      return true
    }
  }, [slipMode, parlayStake, singleStakes, balance, slipSelections, parlayBoostActive, pushToast])

  const handleCashOut = useCallback(
    (betId: string, amount: number) => {
      setBets((prev) =>
        prev.map((b) =>
          b.id === betId ? { ...b, status: 'cashed_out', settledAmount: amount } : b
        )
      )
      setBalance((b) => Number((b + amount).toFixed(2)))
      setTransactions((prev) => [
        {
          id: `tx-${Date.now()}`,
          type: 'cashout',
          label: 'Instant Cash-Out',
          amount,
          timestamp: Date.now(),
        },
        ...prev,
      ])
      pushToast(`Cashed out ${formatCurrency(amount)}!`, 'sky')
    },
    [pushToast]
  )

  const handleSimulateSettle = useCallback(
    (betId: string, won: boolean) => {
      let payout = 0
      setBets((prev) =>
        prev.map((b) => {
          if (b.id !== betId) return b
          payout = won ? b.potentialPayout : 0
          return { ...b, status: won ? 'won' : 'lost', settledAmount: payout }
        })
      )
      if (won) {
        setTimeout(() => {
          setBalance((b) => Number((b + payout).toFixed(2)))
          setTransactions((prev) => [
            {
              id: `tx-${Date.now()}`,
              type: 'win',
              label: 'Simulated Bet Win',
              amount: payout,
              timestamp: Date.now(),
            },
            ...prev,
          ])
          pushToast(`Winner! +${formatCurrency(payout)} added`, 'emerald')
        }, 50)
      } else {
        pushToast('Simulated result: Bet lost', 'rose')
      }
    },
    [pushToast]
  )

  const handleDeposit = useCallback(
    (amount: number) => {
      setBalance((b) => Number((b + amount).toFixed(2)))
      setTransactions((prev) => [
        {
          id: `tx-${Date.now()}`,
          type: 'deposit',
          label: 'Virtual Top-Up',
          amount,
          timestamp: Date.now(),
        },
        ...prev,
      ])
      pushToast(`Added ${formatCurrency(amount)} play balance`, 'emerald')
    },
    [pushToast]
  )

  const handleClaimBonus = useCallback(() => {
    if (bonusClaimed) return
    setBonusClaimed(true)
    handleDeposit(500)
  }, [bonusClaimed, handleDeposit])

  return (
    <div className="min-h-screen bg-[#080B10] text-slate-100 flex flex-col">
      {/* Navbar */}
      <Navbar
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab)
          if (tab === 'live') {
            setOnlyLive(true)
            setOnlyFavorites(false)
          } else if (tab === 'sports') {
            setOnlyLive(false)
          }
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        balance={balance}
        onOpenWallet={() => setWalletOpen(true)}
        oddsFormat={oddsFormat}
        onToggleOddsFormat={() => setOddsFormat((f) => (f === 'decimal' ? 'american' : 'decimal'))}
        slipCount={slipSelections.length}
        openBetsCount={openBetsCount}
        liveCount={liveMatches.length}
        onOpenMobileSlip={() => setMobileSlipOpen(true)}
      />

      {/* Live Score Ticker Strip */}
      <div className="overflow-hidden border-b border-white/[0.05] bg-[#0B0F17]/90 py-2">
        <div className="animate-ticker flex w-max items-center gap-6 px-4">
          {[...liveMatches, ...liveMatches].map((m, i) => (
            <button
              key={`${m.id}-${i}`}
              onClick={() => setActiveMatchId(m.id)}
              className="flex shrink-0 items-center gap-2.5 rounded-full border border-white/[0.06] bg-white/[0.02] px-3 py-1 text-[11px] transition hover:border-emerald-400/35 hover:bg-white/[0.05]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse" />
              <span className="font-semibold text-slate-300">{m.home.short}</span>
              <span className="font-mono font-bold text-emerald-400 tabular-nums">
                {m.home.score}–{m.away.score}
              </span>
              <span className="font-semibold text-slate-300">{m.away.short}</span>
              <span className="text-slate-500">{m.statusText}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main 3-Column Shell */}
      <main className="mx-auto flex w-full max-w-[1600px] flex-1 gap-5 px-4 py-5 lg:px-6">
        {/* Left Sidebar */}
        <Sidebar
          selectedSport={selectedSport}
          onSelectSport={(sp) => {
            setSelectedSport(sp)
            setOnlyFavorites(false)
            setActiveTab('sports')
          }}
          counts={sportCounts}
          liveCount={liveMatches.length}
          favoritesCount={favorites.length}
          onlyFavorites={onlyFavorites}
          onToggleFavorites={() => {
            setOnlyFavorites((v) => !v)
            setActiveTab('sports')
          }}
          onlyLive={onlyLive}
          onToggleLive={() => {
            setOnlyLive((v) => !v)
            setActiveTab('sports')
          }}
          onOpenPromos={() => setActiveTab('promos')}
          parlayBoostActive={parlayBoostActive}
        />

        {/* Center Content */}
        <div className="min-w-0 flex-1 space-y-5">
          <AnimatePresence mode="wait">
            {activeTab === 'mybets' ? (
              <motion.div
                key="view-mybets"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <MyBetsView
                  bets={bets}
                  oddsFormat={oddsFormat}
                  onCashOut={handleCashOut}
                  onSimulateSettle={handleSimulateSettle}
                  onGoToSports={() => setActiveTab('sports')}
                />
              </motion.div>
            ) : activeTab === 'promos' ? (
              <motion.div
                key="view-promos"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <PromotionsView
                  parlayBoostActive={parlayBoostActive}
                  onToggleParlayBoost={() => {
                    setParlayBoostActive((v) => {
                      const next = !v
                      pushToast(
                        next ? '+20% Parlay Boost activated!' : 'Parlay Boost paused',
                        next ? 'emerald' : 'sky'
                      )
                      return next
                    })
                  }}
                  onClaimBonusCash={handleClaimBonus}
                  bonusClaimed={bonusClaimed}
                />
              </motion.div>
            ) : (
              <motion.div
                key="view-sports"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                {/* Hero Spotlight (only on main Sports view without search) */}
                {activeTab === 'sports' && !searchQuery && !onlyFavorites && (
                  <HeroSpotlight
                    matches={matches}
                    oddsFormat={oddsFormat}
                    selectedKeys={selectedKeys}
                    onTogglePick={handleTogglePick}
                    onOpenMatch={(m) => setActiveMatchId(m.id)}
                  />
                )}

                {/* Mobile Search */}
                <div className="relative lg:hidden">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search teams, leagues..."
                    className="h-10 w-full rounded-xl border border-white/[0.08] bg-[#111722] pl-9 pr-3 text-sm text-white placeholder-slate-500 focus:border-emerald-400/40 focus:outline-none"
                  />
                </div>

                {/* Sport Filter Pills + Sort Controls */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                    {SPORTS.map((sp) => {
                      const active = selectedSport === sp.id && !onlyFavorites
                      return (
                        <button
                          key={sp.id}
                          onClick={() => {
                            setSelectedSport(sp.id)
                            setOnlyFavorites(false)
                          }}
                          className={`relative shrink-0 flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                            active
                              ? 'text-slate-950'
                              : 'bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="sport-chip"
                              transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                              className="absolute inset-0 -z-10 rounded-xl bg-emerald-400 shadow-md shadow-emerald-400/20"
                            />
                          )}
                          <span>{sp.emoji}</span>
                          <span>{sp.label}</span>
                        </button>
                      )
                    })}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setOnlyLive((v) => !v)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                        onlyLive || activeTab === 'live'
                          ? 'border-rose-500/40 bg-rose-500/15 text-rose-300'
                          : 'border-white/[0.07] bg-white/[0.03] text-slate-400 hover:text-white'
                      }`}
                    >
                      <Flame className="h-3.5 w-3.5" />
                      Live
                    </button>
                    <button
                      onClick={() =>
                        setSortBy((s) =>
                          s === 'popular' ? 'live' : s === 'live' ? 'odds' : 'popular'
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-1.5 text-xs font-semibold text-slate-300 transition hover:bg-white/[0.07]"
                    >
                      <ArrowUpDown className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="capitalize">{sortBy}</span>
                    </button>
                  </div>
                </div>

                {/* Section Heading */}
                <div className="flex items-center justify-between">
                  <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
                    {onlyFavorites ? (
                      <>
                        <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> Favorite Matches
                      </>
                    ) : activeTab === 'live' || onlyLive ? (
                      <>
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-500 animate-pulse" />
                        Live In-Play Odds
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 text-emerald-400" />
                        {selectedSport === 'all'
                          ? 'Trending Events'
                          : SPORTS.find((s) => s.id === selectedSport)?.label}
                      </>
                    )}
                  </h2>
                  <span className="text-xs font-medium text-slate-500 tabular-nums">
                    {filteredMatches.length} event{filteredMatches.length === 1 ? '' : 's'}
                  </span>
                </div>

                {/* Match Cards */}
                <div className="space-y-3">
                  <AnimatePresence mode="popLayout">
                    {filteredMatches.length > 0 ? (
                      filteredMatches.map((match) => (
                        <MatchCard
                          key={match.id}
                          match={match}
                          oddsFormat={oddsFormat}
                          selectedKeys={selectedKeys}
                          isFavorite={favorites.includes(match.id)}
                          onToggleFavorite={handleToggleFavorite}
                          onTogglePick={handleTogglePick}
                          onOpenMatch={(m) => setActiveMatchId(m.id)}
                        />
                      ))
                    ) : (
                      <motion.div
                        key="no-matches"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="rounded-3xl border border-dashed border-white/[0.08] py-16 text-center"
                      >
                        <p className="text-sm font-semibold text-slate-300">
                          No matching events found
                        </p>
                        <button
                          onClick={() => {
                            setSearchQuery('')
                            setSelectedSport('all')
                            setOnlyLive(false)
                            setOnlyFavorites(false)
                          }}
                          className="mt-3 rounded-xl bg-white/[0.07] px-4 py-2 text-xs font-semibold text-emerald-300 hover:bg-white/[0.12]"
                        >
                          Reset Filters
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Desktop Right Bet Slip */}
        <aside className="hidden w-[332px] shrink-0 xl:block">
          <BetSlip
            selections={slipSelections}
            mode={slipMode}
            onModeChange={setSlipMode}
            singleStakes={singleStakes}
            onSingleStakeChange={(k, v) => setSingleStakes((st) => ({ ...st, [k]: v }))}
            parlayStake={parlayStake}
            onParlayStakeChange={setParlayStake}
            balance={balance}
            oddsFormat={oddsFormat}
            parlayBoostActive={parlayBoostActive}
            onRemove={(key) => setSlipSelections((prev) => prev.filter((s) => s.key !== key))}
            onClearAll={() => setSlipSelections([])}
            onPlaceBet={handlePlaceBet}
          />
        </aside>
      </main>

      {/* Mobile Floating Bet Slip Bar */}
      <AnimatePresence>
        {slipSelections.length > 0 && !mobileSlipOpen && (
          <motion.button
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            onClick={() => setMobileSlipOpen(true)}
            className="fixed bottom-4 left-4 right-4 z-40 flex items-center justify-between rounded-2xl bg-emerald-400 px-5 py-3.5 text-slate-950 shadow-2xl shadow-emerald-400/30 xl:hidden"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 min-w-[24px] items-center justify-center rounded-full bg-slate-950 px-1.5 text-xs font-bold text-emerald-400">
                {slipSelections.length}
              </span>
              <span className="text-sm font-bold">
                {slipMode === 'parlay' ? 'View Parlay Slip' : 'View Bet Slip'}
              </span>
            </div>
            <span className="font-mono text-sm font-extrabold tabular-nums">
              Open →
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Mobile Bet Slip Drawer */}
      <AnimatePresence>
        {mobileSlipOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileSlipOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm xl:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed bottom-0 right-0 top-0 z-50 w-full max-w-sm bg-[#0F151F] shadow-2xl xl:hidden"
            >
              <BetSlip
                selections={slipSelections}
                mode={slipMode}
                onModeChange={setSlipMode}
                singleStakes={singleStakes}
                onSingleStakeChange={(k, v) => setSingleStakes((st) => ({ ...st, [k]: v }))}
                parlayStake={parlayStake}
                onParlayStakeChange={setParlayStake}
                balance={balance}
                oddsFormat={oddsFormat}
                parlayBoostActive={parlayBoostActive}
                onRemove={(key) => setSlipSelections((prev) => prev.filter((s) => s.key !== key))}
                onClearAll={() => setSlipSelections([])}
                onPlaceBet={handlePlaceBet}
                isMobileDrawer
                onCloseMobile={() => setMobileSlipOpen(false)}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Match Detail Slide-over */}
      <MatchDetailDrawer
        match={activeMatch}
        onClose={() => setActiveMatchId(null)}
        oddsFormat={oddsFormat}
        selectedKeys={selectedKeys}
        onTogglePick={handleTogglePick}
      />

      {/* Wallet Modal */}
      <WalletModal
        isOpen={walletOpen}
        onClose={() => setWalletOpen(false)}
        balance={balance}
        transactions={transactions}
        onDeposit={handleDeposit}
      />

      {/* Toast Notifications */}
      <div className="pointer-events-none fixed bottom-5 right-5 z-[60] flex flex-col gap-2">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.95 }}
              className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold shadow-2xl backdrop-blur-md ${
                t.tone === 'emerald'
                  ? 'border-emerald-400/30 bg-[#0D1F18]/95 text-emerald-200'
                  : t.tone === 'sky'
                  ? 'border-sky-400/30 bg-[#0D1A26]/95 text-sky-200'
                  : 'border-rose-500/30 bg-[#231015]/95 text-rose-200'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              <span>{t.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default App
