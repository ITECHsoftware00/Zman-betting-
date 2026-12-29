import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownLeft, ArrowUpRight, ShieldCheck, Wallet, X } from 'lucide-react'
import type { WalletTx } from '../types'
import { formatCurrency, formatTimeAgo } from '../utils/odds'

interface WalletModalProps {
  isOpen: boolean
  onClose: () => void
  balance: number
  transactions: WalletTx[]
  onDeposit: (amount: number) => void
}

const REFILL_AMOUNTS = [100, 500, 1000, 2500]

export function WalletModal({
  isOpen,
  onClose,
  balance,
  transactions,
  onDeposit,
}: WalletModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className="pointer-events-auto w-full max-w-md overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0E141E] shadow-2xl"
            >
              {/* Header */}
              <div className="relative overflow-hidden bg-gradient-to-br from-emerald-500/20 via-[#121D2A] to-[#0E141E] p-6 border-b border-white/[0.06]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <Wallet className="h-4 w-4 text-emerald-400" />
                    Demo Wallet
                  </div>
                  <button
                    onClick={onClose}
                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/[0.08] text-slate-300 transition hover:bg-white/[0.14]"
                    aria-label="Close wallet"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-5">
                  <div className="text-xs font-medium text-emerald-200/70">Play-Money Balance</div>
                  <motion.div
                    key={balance.toFixed(2)}
                    initial={{ scale: 1.04 }}
                    animate={{ scale: 1 }}
                    className="mt-1 font-mono text-3xl font-bold text-white tabular-nums"
                  >
                    {formatCurrency(balance)}
                  </motion.div>
                </div>
              </div>

              {/* Refill Buttons */}
              <div className="p-6 space-y-5">
                <div>
                  <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Instant Virtual Top-Up
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {REFILL_AMOUNTS.map((amt) => (
                      <motion.button
                        key={amt}
                        whileTap={{ scale: 0.94 }}
                        onClick={() => onDeposit(amt)}
                        className="rounded-xl border border-emerald-400/25 bg-emerald-400/10 py-2.5 font-mono text-xs font-bold text-emerald-300 transition hover:bg-emerald-400/20"
                      >
                        +${amt}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Recent Activity */}
                <div>
                  <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Recent Activity
                  </div>
                  <div className="max-h-52 overflow-y-auto space-y-2 pr-1">
                    {transactions.length === 0 ? (
                      <div className="rounded-xl border border-dashed border-white/[0.08] py-6 text-center text-xs text-slate-500">
                        No transactions yet.
                      </div>
                    ) : (
                      transactions.slice(0, 12).map((tx) => {
                        const positive = tx.amount >= 0
                        return (
                          <div
                            key={tx.id}
                            className="flex items-center justify-between rounded-xl bg-white/[0.03] px-3 py-2.5"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                                  positive
                                    ? 'bg-emerald-400/15 text-emerald-400'
                                    : 'bg-rose-500/15 text-rose-400'
                                }`}
                              >
                                {positive ? (
                                  <ArrowDownLeft className="h-3.5 w-3.5" />
                                ) : (
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                )}
                              </span>
                              <div className="min-w-0">
                                <div className="truncate text-xs font-medium text-slate-200">
                                  {tx.label}
                                </div>
                                <div className="text-[10px] text-slate-500">
                                  {formatTimeAgo(tx.timestamp)}
                                </div>
                              </div>
                            </div>
                            <span
                              className={`ml-2 shrink-0 font-mono text-xs font-bold tabular-nums ${
                                positive ? 'text-emerald-400' : 'text-slate-300'
                              }`}
                            >
                              {formatCurrency(tx.amount, true)}
                            </span>
                          </div>
                        )
                      })
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-xl bg-white/[0.03] px-3 py-2 text-[11px] text-slate-400">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>Virtual demo credits only. No payment method is ever requested.</span>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
