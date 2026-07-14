import { Crown, Trophy, Medal } from 'lucide-react'
import { ASSETS, CHAMPIONS } from '../data.js'
import { Reveal, PageHero, Embers, Eyebrow } from '../ui.jsx'

export default function ChampionsHall() {
  const [reigning, ...past] = CHAMPIONS

  return (
    <>
      <PageHero
        eyebrow="Hall of Fame"
        title={<>Champions'<br />Hall</>}
        sub="Every champion is earned, not given — their name engraved forever in the halls of Valhalla."
        image={ASSETS.field}
      />

      {/* Reigning champion */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <Embers count={20} className="opacity-70" />
        <div className="relative mx-auto max-w-5xl px-6 sm:px-10">
          <Reveal>
            <div className="relative overflow-hidden rounded-4xl border border-accent/30 bg-gradient-to-b from-surface-2 to-surface p-8 text-center sm:p-14">
              <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-accent/10 to-transparent" />
              <div className="relative">
                <Eyebrow className="justify-center">Reigning Champion · {reigning.year}</Eyebrow>
                <div className="mx-auto mt-8 inline-flex h-24 w-24 items-center justify-center rounded-full border border-accent/40 bg-deep">
                  <Crown className="h-12 w-12 text-accent" strokeWidth={1.8} />
                </div>
                <h2 className="mt-8 font-impact text-5xl uppercase text-ink sm:text-7xl">
                  <span className="gold-text">{reigning.team}</span>
                </h2>
                <p className="mt-3 font-mono text-sm uppercase tracking-[0.2em] text-muted">
                  {reigning.manager} · {reigning.record}
                </p>
                <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted">{reigning.note}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Roll of champions */}
      <section className="border-t border-divider bg-deep py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16">
          <Reveal className="mb-12 text-center">
            <Eyebrow className="justify-center">The Roll of Legends</Eyebrow>
            <h2 className="mt-5 font-impact text-4xl uppercase text-ink sm:text-6xl">Past Champions</h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            {past.map((c, i) => (
              <Reveal key={c.year} delay={i * 80}>
                <div className="card card-hover flex items-center gap-5 rounded-3xl p-6">
                  <div className="flex flex-col items-center justify-center rounded-2xl border border-divider bg-background px-4 py-3">
                    <Trophy className="h-6 w-6 text-accent" strokeWidth={1.9} />
                    <span className="mt-1 font-impact text-xl text-ink">{c.year}</span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-ink">{c.team}</h3>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                      {c.manager} · {c.record}
                    </p>
                    <p className="mt-2 text-sm text-muted">{c.note}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="mt-12 flex items-center justify-center gap-3 rounded-3xl border border-dashed border-divider bg-surface/40 px-6 py-8 text-center">
              <Medal className="h-6 w-6 shrink-0 text-accent" />
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                Sample records shown · swap in the league's real champions
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
