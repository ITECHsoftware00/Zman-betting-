export type SportId =
  | 'all'
  | 'football'
  | 'basketball'
  | 'tennis'
  | 'mma'
  | 'esports'
  | 'f1'

export type OddsFormat = 'decimal' | 'american'
export type OddsDirection = 'up' | 'down' | null
export type NavTab = 'sports' | 'live' | 'mybets' | 'promos'

export interface TeamInfo {
  name: string
  short: string
  color: string
  accent: string
  score?: number
}

export interface OddOption {
  id: string
  label: string
  value: number
  direction?: OddsDirection
}

export interface Market {
  id: string
  name: string
  category: 'main' | 'totals' | 'handicap' | 'props'
  options: OddOption[]
}

export interface MatchStat {
  label: string
  home: number
  away: number
  unit?: string
}

export interface Match {
  id: string
  sport: Exclude<SportId, 'all'>
  league: string
  country: string
  isLive: boolean
  isFeatured?: boolean
  statusText: string // e.g., "67'", "Q3 04:12", "Set 2", "Today 20:45"
  home: TeamInfo
  away: TeamInfo
  winProb: [number, number, number] // home, draw (0 if none), away
  markets: Market[]
  stats?: MatchStat[]
  viewers?: number
}

export interface BetSelection {
  key: string // matchId::marketId::optionId
  matchId: string
  matchTitle: string
  league: string
  sport: Exclude<SportId, 'all'>
  marketId: string
  marketName: string
  optionId: string
  optionLabel: string
  odds: number
  prevOdds?: number
  isLive: boolean
}

export interface PlacedBet {
  id: string
  mode: 'single' | 'parlay'
  selections: BetSelection[]
  stake: number
  totalOdds: number
  boostPct: number
  potentialPayout: number
  status: 'open' | 'won' | 'lost' | 'cashed_out'
  createdAt: number
  settledAmount?: number
}

export interface WalletTx {
  id: string
  type: 'deposit' | 'bet' | 'win' | 'cashout'
  label: string
  amount: number
  timestamp: number
}
