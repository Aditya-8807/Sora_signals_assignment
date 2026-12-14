import { steps } from '../data/content'

export function HowItWorks() {
  return (
    <section id="how" className="container-x py-20 sm:py-28">
      <div className="reveal max-w-2xl">
        <p className="eyebrow">How it works</p>
        <h2 className="h2 mt-3">From a raw price gap to a trade you can trust, in four steps.</h2>
      </div>
      <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <li key={s.n} className="reveal card p-6">
            <span className="font-mono text-sm text-emerald-600 dark:text-emerald-400">{s.n}</span>
            <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm muted">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
