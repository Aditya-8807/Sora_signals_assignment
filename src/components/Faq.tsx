import { faqs } from '../data/content'

export function Faq() {
  return (
    <section id="faq" className="container-x py-20 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div className="reveal">
          <p className="eyebrow">FAQ</p>
          <h2 className="h2 mt-3">Straight answers before you trade.</h2>
          <p className="mt-4 muted">SoraSignals is an information tool. It never holds your funds or your API keys.</p>
        </div>
        <div className="divide-y divide-slate-200 dark:divide-white/10">
          {faqs.map((f) => (
            <details key={f.q} className="reveal group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                {f.q}
                <span aria-hidden="true" className="text-xl transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
