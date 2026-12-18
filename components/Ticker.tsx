import { opportunities, netPct } from '@/data/content'

export function Ticker() {
  const row = [...opportunities, ...opportunities]
  return (
    <div className="border-y border-slate-200 bg-white/60 py-3 dark:border-white/5 dark:bg-white/[.02]" aria-hidden="true">
      <div className="overflow-hidden">
        <div className="animate-ticker flex w-max gap-10 font-mono text-sm">
          {row.map((o, i) => (
            <span key={i} className="flex items-center gap-2 whitespace-nowrap">
              <span className="font-semibold">{o.coin}</span>
              <span className="muted">{o.buy.exchange} → {o.sell.exchange}</span>
              <span className={netPct(o) >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>{netPct(o) >= 0 ? '+' : ''}{netPct(o).toFixed(2)}% net</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
