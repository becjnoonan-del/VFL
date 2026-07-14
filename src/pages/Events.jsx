import { CalendarDays, MapPin } from 'lucide-react'
import { ASSETS, EVENTS } from '../data.js'
import { Reveal, PageHero } from '../ui.jsx'

export default function Events() {
  return (
    <>
      <PageHero
        eyebrow="The Campaign"
        title={<>Season<br />Events</>}
        sub="From Draft Day to the Victory Bowl — the road to glory, one battle at a time."
        image={ASSETS.field}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">
          <div className="relative">
            {/* timeline spine */}
            <div className="absolute left-[27px] top-2 bottom-2 hidden w-px bg-gradient-to-b from-accent/60 via-divider to-transparent sm:block" />

            <div className="space-y-5">
              {EVENTS.map((e, i) => (
                <Reveal key={e.title} delay={i * 70}>
                  <div className="relative flex gap-5">
                    {/* node */}
                    <div className="relative z-10 hidden sm:flex">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-deep">
                        <CalendarDays className="h-5 w-5 text-accent" />
                      </div>
                    </div>
                    <div className="card card-hover flex flex-1 flex-col gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-5">
                        <div className="flex flex-col items-center rounded-2xl border border-divider bg-background px-4 py-2 text-center">
                          <span className="font-impact text-xl text-ink">{e.date.split(' ')[1]}</span>
                          <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                            {e.date.split(' ')[0]}
                          </span>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{e.month}</p>
                          <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-ink">
                            {e.title}
                          </h3>
                          <p className="mt-1 text-sm text-muted">{e.desc}</p>
                        </div>
                      </div>
                      <span className="w-fit shrink-0 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent">
                        {e.tag}
                      </span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={120}>
            <div className="mt-10 flex items-center gap-4 rounded-3xl border border-dashed border-divider bg-surface/40 px-6 py-6">
              <MapPin className="h-6 w-6 shrink-0 text-accent" />
              <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.15em] text-muted">
                Sample schedule · set the league's real dates, locations & matchups.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
