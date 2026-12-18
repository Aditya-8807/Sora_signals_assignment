import { plans } from '@/data/content'

export function Pricing() {
  return (
    <section id="pricing" className="bg-white py-20 sm:py-28 dark:bg-ink-900/40">
      <div className="container-x">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow">Plans</p>
          <h2 className="h2 mt-3">Start free. Upgrade when the alerts start paying for themselves.</h2>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {plans.map((p) => (
            <article key={p.name} className={`reveal card relative flex flex-col p-7 ${p.featured ? 'border-emerald-500 ring-1 ring-emerald-500 dark:border-emerald-500' : ''}`}>
              {p.featured && <span className="absolute -top-3 left-7 rounded-full bg-emerald-500 px-3 py-0.5 text-xs font-semibold text-ink-950">Most popular</span>}
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-1 text-sm muted">{p.blurb}</p>
              <p className="mt-6"><span className="text-4xl font-semibold">{p.price}</span> <span className="text-sm muted">{p.period}</span></p>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2"><span aria-hidden="true" className="text-emerald-500">✓</span>{f}</li>
                ))}
              </ul>
              <a href="#top" className={`mt-8 ${p.featured ? 'btn-primary' : 'btn-ghost'}`}>{p.cta}</a>
            </article>
          ))}
        </div>
        <p className="mt-6 text-center text-xs muted">Sample plans and prices for this design. See the live app for current pricing.</p>

        <div className="reveal card mt-12 flex flex-col items-start justify-between gap-4 bg-gradient-to-r from-emerald-500/10 to-indigo-500/10 p-7 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-semibold">Earn 25% for life on every friend you refer</h3>
            <p className="mt-1 text-sm muted">Share your referral link from your dashboard. They get 10% off their subscription, and you earn on every month they stay.</p>
          </div>
          <a href="#top" className="btn-ghost shrink-0">Get my referral link</a>
        </div>
      </div>
    </section>
  )
}
