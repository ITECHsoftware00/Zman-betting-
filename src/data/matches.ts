import type { Match, SportId } from '../types'

export interface SportMeta {
  id: SportId
  label: string
  emoji: string
}

export const SPORTS: SportMeta[] = [
  { id: 'all', label: 'All Sports', emoji: '⚡' },
  { id: 'football', label: 'Football', emoji: '⚽' },
  { id: 'basketball', label: 'Basketball', emoji: '🏀' },
  { id: 'tennis', label: 'Tennis', emoji: '🎾' },
  { id: 'mma', label: 'MMA / UFC', emoji: '🥊' },
  { id: 'esports', label: 'Esports', emoji: '🎮' },
  { id: 'f1', label: 'Formula 1', emoji: '🏎️' },
]

export const INITIAL_MATCHES: Match[] = [
  {
    id: 'm-ars-mci',
    sport: 'football',
    league: 'Premier League',
    country: 'England',
    isLive: true,
    isFeatured: true,
    statusText: "68'",
    viewers: 48210,
    home: { name: 'Arsenal', short: 'ARS', color: '#EF0107', accent: '#FFFFFF', score: 2 },
    away: { name: 'Manchester City', short: 'MCI', color: '#6CABDD', accent: '#1C2C5B', score: 1 },
    winProb: [56, 26, 18],
    stats: [
      { label: 'Possession', home: 47, away: 53, unit: '%' },
      { label: 'Total Shots', home: 14, away: 11 },
      { label: 'Shots on Target', home: 6, away: 4 },
      { label: 'xG', home: 1.92, away: 1.34 },
      { label: 'Corners', home: 5, away: 7 },
    ],
    markets: [
      {
        id: '1x2',
        name: 'Match Winner (1X2)',
        category: 'main',
        options: [
          { id: '1', label: 'Arsenal', value: 1.68 },
          { id: 'X', label: 'Draw', value: 3.75 },
          { id: '2', label: 'Man City', value: 5.20 },
        ],
      },
      {
        id: 'ou-35',
        name: 'Total Goals (O/U 3.5)',
        category: 'totals',
        options: [
          { id: 'o35', label: 'Over 3.5', value: 1.95 },
          { id: 'u35', label: 'Under 3.5', value: 1.88 },
        ],
      },
      {
        id: 'btts',
        name: 'Both Teams to Score',
        category: 'props',
        options: [
          { id: 'yes', label: 'Yes', value: 1.22 },
          { id: 'no', label: 'No', value: 4.10 },
        ],
      },
      {
        id: 'hcp-1',
        name: 'Asian Handicap (-1.5)',
        category: 'handicap',
        options: [
          { id: 'home-hcp', label: 'ARS -1.5', value: 2.95 },
          { id: 'away-hcp', label: 'MCI +1.5', value: 1.41 },
        ],
      },
      {
        id: 'next-goal',
        name: 'Next Goal (4th)',
        category: 'props',
        options: [
          { id: 'ng-home', label: 'Arsenal', value: 2.55 },
          { id: 'ng-none', label: 'No Goal', value: 2.75 },
          { id: 'ng-away', label: 'Man City', value: 2.68 },
        ],
      },
    ],
  },
  {
    id: 'm-lal-bos',
    sport: 'basketball',
    league: 'NBA',
    country: 'USA',
    isLive: true,
    isFeatured: true,
    statusText: 'Q3 04:18',
    viewers: 36540,
    home: { name: 'LA Lakers', short: 'LAL', color: '#552583', accent: '#FDB927', score: 84 },
    away: { name: 'Boston Celtics', short: 'BOS', color: '#007A33', accent: '#FFFFFF', score: 81 },
    winProb: [52, 0, 48],
    stats: [
      { label: 'Field Goal %', home: 49, away: 46, unit: '%' },
      { label: '3PT Made', home: 11, away: 13 },
      { label: 'Rebounds', home: 34, away: 31 },
      { label: 'Assists', home: 22, away: 20 },
      { label: 'Turnovers', home: 7, away: 9 },
    ],
    markets: [
      {
        id: 'ml',
        name: 'Moneyline',
        category: 'main',
        options: [
          { id: '1', label: 'LAL Lakers', value: 1.82 },
          { id: '2', label: 'BOS Celtics', value: 2.02 },
        ],
      },
      {
        id: 'spread',
        name: 'Point Spread',
        category: 'handicap',
        options: [
          { id: 'h-25', label: 'LAL -2.5', value: 1.94 },
          { id: 'a-25', label: 'BOS +2.5', value: 1.90 },
        ],
      },
      {
        id: 'ou-224',
        name: 'Total Points (O/U 224.5)',
        category: 'totals',
        options: [
          { id: 'o224', label: 'Over 224.5', value: 1.89 },
          { id: 'u224', label: 'Under 224.5', value: 1.95 },
        ],
      },
      {
        id: 'q3-win',
        name: 'Q3 Winner',
        category: 'props',
        options: [
          { id: 'q3h', label: 'LAL', value: 1.76 },
          { id: 'q3a', label: 'BOS', value: 2.10 },
        ],
      },
    ],
  },
  {
    id: 'm-rma-fcb',
    sport: 'football',
    league: 'La Liga',
    country: 'Spain',
    isLive: false,
    isFeatured: true,
    statusText: 'Today 20:00',
    viewers: 19400,
    home: { name: 'Real Madrid', short: 'RMA', color: '#FEBE10', accent: '#FFFFFF' },
    away: { name: 'FC Barcelona', short: 'FCB', color: '#A50044', accent: '#004D98' },
    winProb: [46, 26, 28],
    stats: [
      { label: 'Last 5 Wins', home: 4, away: 3 },
      { label: 'Avg Goals Scored', home: 2.4, away: 2.2 },
      { label: 'Clean Sheets', home: 9, away: 7 },
    ],
    markets: [
      {
        id: '1x2',
        name: 'Match Winner (1X2)',
        category: 'main',
        options: [
          { id: '1', label: 'Real Madrid', value: 2.05 },
          { id: 'X', label: 'Draw', value: 3.60 },
          { id: '2', label: 'Barcelona', value: 3.35 },
        ],
      },
      {
        id: 'ou-25',
        name: 'Total Goals (O/U 2.5)',
        category: 'totals',
        options: [
          { id: 'o25', label: 'Over 2.5', value: 1.66 },
          { id: 'u25', label: 'Under 2.5', value: 2.24 },
        ],
      },
      {
        id: 'btts',
        name: 'Both Teams to Score',
        category: 'props',
        options: [
          { id: 'yes', label: 'Yes', value: 1.54 },
          { id: 'no', label: 'No', value: 2.45 },
        ],
      },
    ],
  },
  {
    id: 'm-psg-bay',
    sport: 'football',
    league: 'Champions League',
    country: 'Europe',
    isLive: true,
    statusText: "34'",
    viewers: 27900,
    home: { name: 'PSG', short: 'PSG', color: '#004170', accent: '#DA291C', score: 1 },
    away: { name: 'Bayern Munich', short: 'BAY', color: '#DC052D', accent: '#FFFFFF', score: 1 },
    winProb: [39, 30, 31],
    stats: [
      { label: 'Possession', home: 51, away: 49, unit: '%' },
      { label: 'Total Shots', home: 7, away: 8 },
      { label: 'Shots on Target', home: 3, away: 3 },
      { label: 'xG', home: 0.94, away: 1.05 },
    ],
    markets: [
      {
        id: '1x2',
        name: 'Match Winner (1X2)',
        category: 'main',
        options: [
          { id: '1', label: 'PSG', value: 2.42 },
          { id: 'X', label: 'Draw', value: 3.30 },
          { id: '2', label: 'Bayern', value: 2.95 },
        ],
      },
      {
        id: 'ou-35',
        name: 'Total Goals (O/U 3.5)',
        category: 'totals',
        options: [
          { id: 'o35', label: 'Over 3.5', value: 1.84 },
          { id: 'u35', label: 'Under 3.5', value: 1.98 },
        ],
      },
      {
        id: 'hcp-05',
        name: 'Draw No Bet',
        category: 'handicap',
        options: [
          { id: 'dnb-1', label: 'PSG DNB', value: 1.74 },
          { id: 'dnb-2', label: 'Bayern DNB', value: 2.12 },
        ],
      },
    ],
  },
  {
    id: 'm-alc-sin',
    sport: 'tennis',
    league: 'ATP Tour Finals',
    country: 'Turin',
    isLive: true,
    statusText: 'Set 2 • 4-3',
    viewers: 22150,
    home: { name: 'C. Alcaraz', short: 'ALC', color: '#F59E0B', accent: '#111827', score: 6 },
    away: { name: 'J. Sinner', short: 'SIN', color: '#22C55E', accent: '#FFFFFF', score: 4 },
    winProb: [61, 0, 39],
    stats: [
      { label: 'Aces', home: 7, away: 9 },
      { label: '1st Serve %', home: 68, away: 64, unit: '%' },
      { label: 'Winners', home: 24, away: 19 },
      { label: 'Unforced Errors', home: 14, away: 17 },
    ],
    markets: [
      {
        id: 'ml',
        name: 'Match Winner',
        category: 'main',
        options: [
          { id: '1', label: 'Alcaraz', value: 1.58 },
          { id: '2', label: 'Sinner', value: 2.40 },
        ],
      },
      {
        id: 'set-2',
        name: 'Set 2 Winner',
        category: 'props',
        options: [
          { id: 's2-1', label: 'Alcaraz', value: 1.65 },
          { id: 's2-2', label: 'Sinner', value: 2.25 },
        ],
      },
      {
        id: 'games-ou',
        name: 'Total Games (O/U 22.5)',
        category: 'totals',
        options: [
          { id: 'o225', label: 'Over 22.5', value: 1.92 },
          { id: 'u225', label: 'Under 22.5', value: 1.88 },
        ],
      },
    ],
  },
  {
    id: 'm-gsw-den',
    sport: 'basketball',
    league: 'NBA',
    country: 'USA',
    isLive: false,
    statusText: 'Today 22:30',
    viewers: 11200,
    home: { name: 'Golden State Warriors', short: 'GSW', color: '#1D428A', accent: '#FFC72C' },
    away: { name: 'Denver Nuggets', short: 'DEN', color: '#0E2240', accent: '#FEC524' },
    winProb: [44, 0, 56],
    stats: [
      { label: 'Points/Game', home: 117.4, away: 119.1 },
      { label: '3PT %', home: 38.6, away: 37.2, unit: '%' },
      { label: 'Rebounds/Game', home: 43.2, away: 45.8 },
    ],
    markets: [
      {
        id: 'ml',
        name: 'Moneyline',
        category: 'main',
        options: [
          { id: '1', label: 'GSW Warriors', value: 2.18 },
          { id: '2', label: 'DEN Nuggets', value: 1.72 },
        ],
      },
      {
        id: 'spread',
        name: 'Point Spread',
        category: 'handicap',
        options: [
          { id: 'h-p35', label: 'GSW +3.5', value: 1.88 },
          { id: 'a-m35', label: 'DEN -3.5', value: 1.96 },
        ],
      },
      {
        id: 'ou-230',
        name: 'Total Points (O/U 230.5)',
        category: 'totals',
        options: [
          { id: 'o230', label: 'Over 230.5', value: 1.91 },
          { id: 'u230', label: 'Under 230.5', value: 1.91 },
        ],
      },
    ],
  },
  {
    id: 'm-ufc-312',
    sport: 'mma',
    league: 'UFC 312 Main Event',
    country: 'Las Vegas',
    isLive: false,
    statusText: 'Sat 23:00',
    viewers: 31800,
    home: { name: 'I. Makhachev', short: 'MAK', color: '#10B981', accent: '#064E3B' },
    away: { name: 'A. Tsarukyan', short: 'TSA', color: '#EF4444', accent: '#7F1D1D' },
    winProb: [68, 0, 32],
    stats: [
      { label: 'Sig. Strikes/Min', home: 2.6, away: 3.9 },
      { label: 'Takedown Avg', home: 3.2, away: 3.4 },
      { label: 'Win Streak', home: 14, away: 4 },
    ],
    markets: [
      {
        id: 'ml',
        name: 'Fight Winner',
        category: 'main',
        options: [
          { id: '1', label: 'Makhachev', value: 1.44 },
          { id: '2', label: 'Tsarukyan', value: 2.85 },
        ],
      },
      {
        id: 'rounds',
        name: 'Total Rounds (O/U 3.5)',
        category: 'totals',
        options: [
          { id: 'o35r', label: 'Over 3.5 Rds', value: 1.78 },
          { id: 'u35r', label: 'Under 3.5 Rds', value: 2.05 },
        ],
      },
      {
        id: 'method',
        name: 'Method of Victory',
        category: 'props',
        options: [
          { id: 'ko', label: 'KO / TKO', value: 3.40 },
          { id: 'sub', label: 'Submission', value: 2.75 },
          { id: 'dec', label: 'Decision', value: 2.15 },
        ],
      },
    ],
  },
  {
    id: 'm-esp-nav',
    sport: 'esports',
    league: 'CS2 Major Finals',
    country: 'Stockholm',
    isLive: true,
    statusText: 'Map 2 • 10-8',
    viewers: 54600,
    home: { name: 'NAVI', short: 'NAV', color: '#FACC15', accent: '#0F172A', score: 10 },
    away: { name: 'FaZe Clan', short: 'FAZ', color: '#E11D48', accent: '#FFFFFF', score: 8 },
    winProb: [58, 0, 42],
    stats: [
      { label: 'Map Score', home: 1, away: 0 },
      { label: 'Opening Duels', home: 11, away: 7 },
      { label: 'Headshot %', home: 54, away: 49, unit: '%' },
    ],
    markets: [
      {
        id: 'ml',
        name: 'Match Winner',
        category: 'main',
        options: [
          { id: '1', label: 'NAVI', value: 1.62 },
          { id: '2', label: 'FaZe Clan', value: 2.32 },
        ],
      },
      {
        id: 'map2',
        name: 'Map 2 Winner',
        category: 'props',
        options: [
          { id: 'm2-1', label: 'NAVI', value: 1.71 },
          { id: 'm2-2', label: 'FaZe', value: 2.15 },
        ],
      },
      {
        id: 'ou-215',
        name: 'Map 2 Total Rounds',
        category: 'totals',
        options: [
          { id: 'o215', label: 'Over 21.5', value: 1.85 },
          { id: 'u215', label: 'Under 21.5', value: 1.95 },
        ],
      },
    ],
  },
  {
    id: 'm-f1-mon',
    sport: 'f1',
    league: 'Monaco Grand Prix',
    country: 'Monaco',
    isLive: false,
    statusText: 'Sun 14:00',
    viewers: 26300,
    home: { name: 'M. Verstappen', short: 'VER', color: '#1E41FF', accent: '#F59E0B' },
    away: { name: 'C. Leclerc', short: 'LEC', color: '#DC0000', accent: '#FFFFFF' },
    winProb: [51, 0, 49],
    stats: [
      { label: 'Monaco Wins', home: 2, away: 1 },
      { label: 'Avg Quali Pos', home: 2.1, away: 1.8 },
    ],
    markets: [
      {
        id: 'h2h',
        name: 'Head-to-Head Winner',
        category: 'main',
        options: [
          { id: '1', label: 'Verstappen', value: 1.88 },
          { id: '2', label: 'Leclerc', value: 1.94 },
        ],
      },
      {
        id: 'podium',
        name: 'Leclerc Podium Finish',
        category: 'props',
        options: [
          { id: 'py', label: 'Yes', value: 1.48 },
          { id: 'pn', label: 'No', value: 2.60 },
        ],
      },
    ],
  },
  {
    id: 'm-ten-swi',
    sport: 'tennis',
    league: 'WTA Championship',
    country: 'Madrid',
    isLive: false,
    statusText: 'Today 18:15',
    viewers: 8400,
    home: { name: 'I. Swiatek', short: 'SWI', color: '#EC4899', accent: '#FFFFFF' },
    away: { name: 'A. Sabalenka', short: 'SAB', color: '#8B5CF6', accent: '#FFFFFF' },
    winProb: [54, 0, 46],
    markets: [
      {
        id: 'ml',
        name: 'Match Winner',
        category: 'main',
        options: [
          { id: '1', label: 'Swiatek', value: 1.79 },
          { id: '2', label: 'Sabalenka', value: 2.08 },
        ],
      },
      {
        id: 'ou-215t',
        name: 'Total Games (O/U 21.5)',
        category: 'totals',
        options: [
          { id: 'o215t', label: 'Over 21.5', value: 1.90 },
          { id: 'u215t', label: 'Under 21.5', value: 1.92 },
        ],
      },
    ],
  },
]
