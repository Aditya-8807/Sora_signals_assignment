'use client'
import { useJitter, fmtPrice } from '@/lib/hooks'

const stats = [
  ['19+', 'CEXs and DEXs'],
  ['50', 'order book levels checked'],
  ['12s', 'live spread recheck'],
  ['0', 'API keys needed'],
]

function FeeReceipt() {
  const buy = useJitter(182.41)
  const sell = useJitter(184.92)
  const gross = ((sell - buy) / buy) * 100
  const fees = [
    ['Trading fees (both legs)', 0.2],
    ['Withdrawal fee', 0.07],
    ['Network fee', 0.04],
  ] as const
  const net = gross - fees.reduce((s, [, f]) => s + f, 0)
  const size = 1000

  return (
    <div className="card relative overflow-hidden p-5 sm:p-6" aria-label="Example opportunity with fees subtracted">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-emerald-400 text-xs font-bold text-white">SOL</span>
          <div>
            <p className="font-semibold">SOL / USDT</p>
            <p className="text-xs muted">CEX → CEX · Solana network</p>
          </div>
        </div>
        <span className="chip gap-1.5 text-emerald-600 dark:text-emerald-400"><span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-500" />Live sample</span>
      </div>

      <div className="grid grid-cols-2 gap-3 font-mono text-sm">
        <div className="rounded-xl bg-slate-100 p-3 dark:bg-white/5">
          <p className="text-xs muted">Buy on MEXC</p>
          <p className="mt-1 text-lg font-semibold">${fmtPrice(buy)}</p>
        </div>
        <div className="rounded-xl bg-slate-100 p-3 dark:bg-white/5">
          <p className="text-xs muted">Sell on Bybit</p>
          <p className="mt-1 text-lg font-semibold">${fmtPrice(sell)}</p>
        </div>
      </div>

      <dl className="mt-5 space-y-2 font-mono text-sm">
        <div className="flex justify-between"><dt className="muted">Gross spread</dt><dd>+{gross.toFixed(2)}%</dd></div>
        {fees.map(([label, f]) => (
          <div key={label} className="flex justify-between"><dt className="muted">{label}</dt><dd className="text-rose-500">−{f.toFixed(2)}%</dd></div>
        ))}
        <div className="flex justify-between border-t border-dashed border-slate-300 pt-3 text-base font-semibold dark:border-white/15">
          <dt>Net profit</dt><dd className="text-emerald-600 dark:text-emerald-400">+{net.toFixed(2)}%</dd>
        </div>
      </dl>

      <div className="mt-4 flex items-center justify-between rounded-xl bg-emerald-500/10 px-3 py-2 text-sm">
        <span>On ${size.toLocaleString()} you keep</span>
        <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-300">≈ ${((size * net) / 100).toFixed(2)}</span>
      </div>
      <p className="mt-3 text-xs muted">Fillable up to ~$18.4k before slippage, from current order book depth.</p>
    </div>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_80%_-10%,rgba(16,185,129,.18),transparent),radial-gradient(40rem_25rem_at_0%_10%,rgba(99,102,241,.14),transparent)]" />
      <div className="container-x grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <p className="eyebrow">Fee-aware crypto arbitrage scanner</p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Most price gaps disappear after fees. <span className="text-emerald-600 dark:text-emerald-400">We show you the ones that don't.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg muted">
            SoraSignals compares the same coin across centralized and decentralized exchanges, subtracts trading, withdrawal and network fees, and checks order book depth, so every opportunity you see is one you could actually take.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#pricing" className="btn-primary">Start free, no card needed</a>
            <a href="#scanner" className="btn-ghost">See live opportunities</a>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-mono text-2xl font-semibold">{v}</dd>
                <dd className="text-xs muted">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
        <FeeReceipt />
      </div>
    </section>
  )
}
