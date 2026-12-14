'use client'
import { useMemo, useState } from 'react'
import { opportunities, grossPct, netPct, routeType } from '@/data/content'
import { fmtPrice, fmtPct } from '@/lib/hooks'

const routes = ['All', 'CEX → CEX', 'CEX → DEX', 'DEX → CEX', 'DEX → DEX'] as const
type SortKey = 'net' | 'gross' | 'depth'

export function Scanner() {
  const [query, setQuery] = useState('')
  const [route, setRoute] = useState<(typeof routes)[number]>('All')
  const [sort, setSort] = useState<SortKey>('net')

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return opportunities
      .filter((o) => route === 'All' || routeType(o) === route)
      .filter((o) => !q || [o.coin, o.buy.exchange, o.sell.exchange, o.network].some((s) => s.toLowerCase().includes(q)))
      .sort((a, b) => (sort === 'net' ? netPct(b) - netPct(a) : sort === 'gross' ? grossPct(b) - grossPct(a) : b.depthUsd - a.depthUsd))
  }, [query, route, sort])

  return (
    <section id="scanner" className="bg-white py-20 sm:py-28 dark:bg-ink-900/40">
      <div className="container-x">
        <div className="reveal grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow">Live opportunities</p>
            <h2 className="h2 mt-3">Search, filter and sort every spread across CEXs and DEXs.</h2>
          </div>
          <p className="muted lg:text-right">Try it: this is a working demo on sample data. Notice how a big gross spread can still rank low once fees are taken out.</p>
        </div>

        <div className="reveal card mt-10 overflow-hidden">
          <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center dark:border-white/10">
            <label className="relative flex-1">
              <span className="sr-only">Search coin, exchange or network</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search coin, exchange or network"
                className="w-full rounded-xl border border-slate-300 bg-transparent px-4 py-2.5 text-sm placeholder:text-slate-400 dark:border-white/15"
              />
            </label>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Route type">
              {routes.map((r) => (
                <button key={r} onClick={() => setRoute(r)} aria-pressed={route === r}
                  className={`chip transition ${route === r ? 'border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' : 'hover:border-slate-400 dark:hover:border-white/30'}`}>
                  {r}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 text-sm">
              <span className="muted">Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className="rounded-lg border border-slate-300 bg-transparent px-2 py-2 dark:border-white/15 dark:bg-ink-900">
                <option value="net">Net profit</option>
                <option value="gross">Gross spread</option>
                <option value="depth">Depth</option>
              </select>
            </label>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="text-xs uppercase tracking-wider muted">
                <tr>
                  <th className="px-4 py-3 font-medium">Coin</th>
                  <th className="px-4 py-3 font-medium">Buy</th>
                  <th className="px-4 py-3 font-medium">Sell</th>
                  <th className="px-4 py-3 font-medium">Network</th>
                  <th className="px-4 py-3 text-right font-medium">Gross</th>
                  <th className="px-4 py-3 text-right font-medium">Fees</th>
                  <th className="px-4 py-3 text-right font-medium">Net</th>
                  <th className="px-4 py-3 text-right font-medium">Depth</th>
                </tr>
              </thead>
              <tbody className="font-mono">
                {rows.map((o) => (
                  <tr key={o.id} className="border-t border-slate-100 dark:border-white/5">
                    <td className="px-4 py-3 font-sans font-semibold">{o.coin}<span className="ml-2 text-xs font-normal muted">{routeType(o)}</span></td>
                    <td className="px-4 py-3">{o.buy.exchange}<br /><span className="text-xs muted">${fmtPrice(o.buy.price)}</span></td>
                    <td className="px-4 py-3">{o.sell.exchange}<br /><span className="text-xs muted">${fmtPrice(o.sell.price)}</span></td>
                    <td className="px-4 py-3 font-sans">{o.network}</td>
                    <td className="px-4 py-3 text-right">{fmtPct(grossPct(o))}</td>
                    <td className="px-4 py-3 text-right text-rose-500">−{o.feesPct.toFixed(2)}%</td>
                    <td className={`px-4 py-3 text-right font-semibold ${netPct(o) > 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}`}>{fmtPct(netPct(o))}</td>
                    <td className="px-4 py-3 text-right">${(o.depthUsd / 1000).toFixed(1)}k</td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr><td colSpan={8} className="px-4 py-10 text-center font-sans muted">No opportunities match. Try another coin or clear the route filter.</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="border-t border-slate-200 px-4 py-3 text-xs muted dark:border-white/10">Sample data for illustration. Fees include trading on both legs, withdrawal and network costs.</p>
        </div>
      </div>
    </section>
  )
}
