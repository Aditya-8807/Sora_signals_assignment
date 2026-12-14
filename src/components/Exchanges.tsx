import { cexes, dexes, networks } from '../data/content'

function Group({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="reveal">
      <h3 className="text-sm font-semibold muted">{title}</h3>
      <ul className="mt-3 flex flex-wrap gap-2">
        {items.map((x) => <li key={x} className="chip px-4 py-2 text-sm">{x}</li>)}
      </ul>
    </div>
  )
}

export function Exchanges() {
  return (
    <section id="exchanges" className="container-x py-20 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div className="reveal">
          <p className="eyebrow">Coverage</p>
          <h2 className="h2 mt-3">The venues where gaps actually open.</h2>
          <p className="mt-4 muted">Arbitrage lives between markets that don't talk to each other: a big CEX and a smaller one, or an order book and an AMM pool on another chain. SoraSignals watches both sides.</p>
          <p className="mt-4 text-xs muted">Venue list shown for illustration; the live app lists current coverage.</p>
        </div>
        <div className="space-y-8">
          <Group title="Centralized exchanges · 20+" items={cexes} />
          <Group title="Decentralized exchanges · 10+" items={dexes} />
          <Group title="Supported networks · 10+" items={networks} />
        </div>
      </div>
    </section>
  )
}
