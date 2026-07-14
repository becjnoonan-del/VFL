import { Gavel } from 'lucide-react'
import { ASSETS, BYLAWS } from '../data.js'
import { Reveal, PageHero, Embers } from '../ui.jsx'

export default function Bylaws() {
  return (
    <>
      <PageHero
        eyebrow="The Law of the Land"
        title="The Bylaws"
        sub="Every manager is equal under these bylaws — enforced with unwavering discipline for the good of the league."
        image={ASSETS.field}
      />

      <section className="relative py-16 sm:py-24">
        <Embers count={10} className="opacity-40" />
        <div className="relative mx-auto max-w-4xl px-6 sm:px-10">
          <div className="space-y-4">
            {BYLAWS.map((b, i) => (
              <Reveal key={b.n} delay={i * 60}>
                <article className="card card-hover group rounded-3xl p-6 sm:p-8">
                  <div className="flex items-start gap-5">
                    <div className="flex shrink-0 flex-col items-center">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-muted">Article</span>
                      <span className="font-impact text-4xl leading-none text-accent transition-colors group-hover:text-primary">
                        {b.n}
                      </span>
                    </div>
                    <div className="border-l border-divider pl-5">
                      <h2 className="font-display text-xl font-semibold uppercase tracking-wide text-ink sm:text-2xl">
                        {b.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{b.body}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="mt-10 flex items-center gap-4 rounded-3xl border border-dashed border-divider bg-surface/40 px-6 py-6">
              <Gavel className="h-6 w-6 shrink-0 text-accent" />
              <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.15em] text-muted">
                Placeholder articles in the league's voice · replace with the official rulebook & scoring settings.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
