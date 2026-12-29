import type { OddsFormat } from '../types'

export function formatOdds(decimal: number, format: OddsFormat): string {
  const safe = Math.max(1.01, decimal)
  if (format === 'decimal') {
    return safe.toFixed(2)
  }
  if (safe >= 2) {
    return `+${Math.round((safe - 1) * 100)}`
  }
  return `${Math.round(-100 / (safe - 1))}`
}

export function formatCurrency(amount: number, showSign = false): string {
  const abs = Math.abs(amount).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  if (showSign) {
    return amount >= 0 ? `+$${abs}` : `-$${abs}`
  }
  return `$${abs}`
}

export function formatTimeAgo(ts: number): string {
  const diff = Math.max(0, Math.floor((Date.now() - ts) / 1000))
  if (diff < 60) return `${diff}s ago`
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  return `${Math.floor(diff / 86400)}d ago`
}

export function calculateCashOutValue(
  stake: number,
  status: 'open' | 'won' | 'lost' | 'cashed_out',
  createdAt: number,
  potentialPayout: number
): number {
  if (status !== 'open') return 0
  // Deterministic gentle fluctuation between 0.72x and 1.18x of stake capped under payout
  const ageSec = (Date.now() - createdAt) / 1000
  const wave = Math.sin(ageSec * 0.45) * 0.14 + Math.cos(ageSec * 0.21) * 0.08
  const raw = stake * (0.94 + wave)
  return Math.min(potentialPayout * 0.9, Math.max(stake * 0.55, Number(raw.toFixed(2))))
}
