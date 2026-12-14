import { Logo } from './Logo'

const cols = [
  ['Product', [['Live scanner', '#scanner'], ['Features', '#features'], ['Pricing', '#pricing'], ['Exchanges', '#exchanges']]],
  ['Resources', [['Blog', '#top'], ['FAQ', '#faq'], ['Referral program', '#pricing']]],
  ['Community', [['Telegram', '#top'], ['Community chat', '#features']]],
] as const

export function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-white/10">
      <div className="container-x py-16">
        <div className="reveal card flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">See today's spreads, net of every fee.</h2>
            <p className="mt-2 muted">Free to start. No card, no API keys.</p>
          </div>
          <a href="#pricing" className="btn-primary shrink-0">Start free</a>
        </div>
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-sm muted">Fee-aware crypto arbitrage signals across centralized and decentralized exchanges.</p>
          </div>
          {cols.map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h3 className="text-sm font-semibold">{title}</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {links.map(([l, h]) => <li key={l}><a href={h} className="muted hover:text-slate-900 dark:hover:text-white">{l}</a></li>)}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-12 text-xs muted">Not financial advice. Arbitrage carries risk: prices move during transfers, withdrawals can pause and liquidity can disappear. Design concept with sample data.</p>
      </div>
    </footer>
  )
}
