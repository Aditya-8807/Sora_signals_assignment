const tools = [
  { title: 'Alerts that find you', body: 'Set a minimum net profit and get a Telegram message, an email or a webhook call the moment a pair clears it.', demo: 'alert' },
  { title: 'Watchlist', body: 'Pin the coins and routes you actually trade so the feed opens on what matters to you.', demo: 'watch' },
  { title: 'Community chat', body: 'Compare notes with other traders on which routes are filling and which networks are congested.', demo: 'chat' },
  { title: 'Light and dark themes', body: 'A dark trading view for long sessions and a light one for daytime. Try the toggle at the top.', demo: 'theme' },
] as const

function Demo({ kind }: { kind: (typeof tools)[number]['demo'] }) {
  switch (kind) {
    case 'alert':
      return (
        <div className="rounded-xl bg-[#229ED9]/10 p-3 text-sm">
          <p className="font-semibold text-[#1c86b8] dark:text-[#5cc2f2]">SoraSignals Bot</p>
          <p className="mt-1">ARB: KuCoin → OKX, <span className="font-mono text-emerald-600 dark:text-emerald-400">+0.81% net</span>, depth $25k</p>
        </div>
      )
    case 'watch':
      return (
        <ul className="space-y-1.5 font-mono text-sm">
          {[['SOL', '+1.07%'], ['TON', '+0.76%'], ['JUP', '+1.09%']].map(([c, v]) => (
            <li key={c} className="flex justify-between rounded-lg bg-slate-100 px-3 py-1.5 dark:bg-white/5"><span>★ {c}</span><span className="text-emerald-600 dark:text-emerald-400">{v}</span></li>
          ))}
        </ul>
      )
    case 'chat':
      return (
        <div className="space-y-2 text-sm">
          <p className="w-fit rounded-xl rounded-bl-sm bg-slate-100 px-3 py-1.5 dark:bg-white/5">Solana withdrawals on MEXC are fast today</p>
          <p className="ml-auto w-fit rounded-xl rounded-br-sm bg-emerald-500/15 px-3 py-1.5">Nice, SOL route filled in 2 min</p>
        </div>
      )
    case 'theme':
      return (
        <div className="flex gap-2" aria-hidden="true">
          <div className="h-16 flex-1 rounded-xl border border-slate-200 bg-white" />
          <div className="h-16 flex-1 rounded-xl border border-white/10 bg-ink-900" />
        </div>
      )
  }
}

export function Toolkit() {
  return (
    <section id="features" className="bg-white py-20 sm:py-28 dark:bg-ink-900/40">
      <div className="container-x">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">Built around your routine</p>
          <h2 className="h2 mt-3">Stop refreshing exchanges. Let the opportunities come to you.</h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {tools.map((t) => (
            <article key={t.title} className="reveal card flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
              <div className="flex-1">
                <h3 className="text-lg font-semibold">{t.title}</h3>
                <p className="mt-2 text-sm muted">{t.body}</p>
              </div>
              <div className="sm:w-56"><Demo kind={t.demo} /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
