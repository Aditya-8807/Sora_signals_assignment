// Visual explainer of the opportunity detail page: order book depth, execution planner, spread history.
const bids = [42, 36, 30, 22, 15, 9]
const asks = [8, 14, 21, 28, 35, 44]
const history = [0.42, 0.55, 0.48, 0.71, 0.66, 0.92, 0.81, 1.05, 0.97, 1.18, 1.02, 1.12]

function Sparkline() {
  const w = 280, h = 90, max = 1.3
  const pts = history.map((v, i) => `${(i / (history.length - 1)) * w},${h - (v / max) * h}`).join(' ')
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-24 w-full" role="img" aria-label="Spread history over the last 12 hours, trending up from 0.4% to about 1.1%">
      <defs>
        <linearGradient id="spark" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#10b981" stopOpacity=".35" />
          <stop offset="1" stopColor="#10b981" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,${h} ${pts} ${w},${h}`} fill="url(#spark)" />
      <polyline points={pts} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  )
}

export function DetailShowcase() {
  return (
    <section className="container-x py-20 sm:py-28">
      <div className="reveal max-w-2xl">
        <p className="eyebrow">Opportunity detail</p>
        <h2 className="h2 mt-3">Every opportunity opens into the three things that decide whether to take it.</h2>
      </div>
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        <article className="reveal card p-6">
          <h3 className="font-semibold">Order book depth</h3>
          <p className="mt-1 text-sm muted">How much size the gap can absorb before slippage closes it.</p>
          <div className="mt-6 grid grid-cols-2 gap-1" aria-hidden="true">
            <div className="space-y-1">{bids.map((b, i) => <div key={i} className="ml-auto h-3 rounded-l bg-emerald-500/70" style={{ width: `${b * 2}%` }} />)}</div>
            <div className="space-y-1">{asks.map((a, i) => <div key={i} className="h-3 rounded-r bg-rose-500/70" style={{ width: `${a * 2}%` }} />)}</div>
          </div>
          <div className="mt-3 flex justify-between font-mono text-xs muted"><span>Bids · MEXC</span><span>Asks · Bybit</span></div>
        </article>

        <article className="reveal card p-6">
          <h3 className="font-semibold">Execution planner</h3>
          <p className="mt-1 text-sm muted">The route, step by step, with what each step costs.</p>
          <ol className="mt-5 space-y-3 text-sm">
            {[
              ['Buy 54.8 SOL on MEXC', '−0.10%'],
              ['Withdraw via Solana network', '−0.11%'],
              ['Sell 54.8 SOL on Bybit', '−0.10%'],
            ].map(([step, cost], i) => (
              <li key={step} className="flex items-center gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-slate-100 font-mono text-xs dark:bg-white/10">{i + 1}</span>
                <span className="flex-1">{step}</span>
                <span className="font-mono text-rose-500">{cost}</span>
              </li>
            ))}
          </ol>
          <p className="mt-5 rounded-lg bg-emerald-500/10 px-3 py-2 font-mono text-sm text-emerald-700 dark:text-emerald-300">Estimated net on $10k: +$107</p>
        </article>

        <article className="reveal card p-6">
          <h3 className="font-semibold">Spread history</h3>
          <p className="mt-1 text-sm muted">Is this gap a one-off blip or a pattern you can rely on?</p>
          <div className="mt-4"><Sparkline /></div>
          <div className="mt-2 flex justify-between font-mono text-xs muted"><span>12h ago</span><span>now · 1.12%</span></div>
        </article>
      </div>
    </section>
  )
}
