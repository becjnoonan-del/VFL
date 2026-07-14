import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { ASSETS, STANDINGS } from '../data.js'
import { Reveal, PageHero, Eyebrow } from '../ui.jsx'

const PLAYOFF_CUT = 6

function Streak({ v }) {
  const win = v.startsWith('W')
  const flat = v === '—'
  const Icon = flat ? Minus : win ? TrendingUp : TrendingDown
  const tint = flat ? 'text-muted' : win ? 'text-emerald-400' : 'text-primary'
  return (
    <span className={`inline-flex items-center gap-1 font-mono text-xs font-semibold ${tint}`}>
      <Icon className="h-3.5 w-3.5" /> {v}
    </span>
  )
}

export default function Standings() {
  return (
    <>
      <PageHero
        eyebrow="Week 13 · Live"
        title={<>Weekly<br />Standings</>}
        sub="The race for glory. Top six seeds advance to the playoffs — everyone else fights for their season."
        image={ASSETS.field}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-10 lg:px-16">
          {/* Legend */}
          <Reveal className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] uppercase tracking-widest text-muted">
              <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-accent" /> Playoff seed</span>
              <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-divider" /> Outside the cut</span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted">PF = points for · PA = points against</span>
          </Reveal>

          {/* Table */}
          <Reveal>
            <div className="overflow-x-auto rounded-4xl border border-divider">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="bg-deep font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
                    <th className="px-5 py-4 font-medium">#</th>
                    <th className="px-3 py-4 font-medium">Team</th>
                    <th className="px-3 py-4 text-center font-medium">W</th>
                    <th className="px-3 py-4 text-center font-medium">L</th>
                    <th className="px-3 py-4 text-right font-medium">PF</th>
                    <th className="px-3 py-4 text-right font-medium">PA</th>
                    <th className="px-5 py-4 text-right font-medium">Streak</th>
                  </tr>
                </thead>
                <tbody>
                  {STANDINGS.map((t) => {
                    const inPlayoffs = t.rank <= PLAYOFF_CUT
                    return (
                      <tr
                        key={t.rank}
                        className={`border-t border-divider transition-colors hover:bg-surface/60 ${
                          t.rank === 1 ? 'bg-accent/[0.06]' : 'bg-background'
                        }`}
                      >
                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex h-7 w-7 items-center justify-center rounded-full font-impact text-sm ${
                              inPlayoffs ? 'bg-accent/15 text-accent' : 'bg-divider/60 text-muted'
                            }`}
                          >
                            {t.rank}
                          </span>
                        </td>
                        <td className="px-3 py-4">
                          <span className="font-display text-base font-semibold uppercase tracking-wide text-ink">
                            {t.team}
                          </span>
                          {t.rank === 1 && (
                            <span className="ml-2 rounded-full bg-primary px-2 py-0.5 align-middle font-mono text-[9px] uppercase tracking-widest text-white">
                              #1
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-4 text-center font-mono text-ink">{t.w}</td>
                        <td className="px-3 py-4 text-center font-mono text-muted">{t.l}</td>
                        <td className="px-3 py-4 text-right font-mono text-ink">{t.pf.toLocaleString()}</td>
                        <td className="px-3 py-4 text-right font-mono text-muted">{t.pa.toLocaleString()}</td>
                        <td className="px-5 py-4 text-right">
                          <Streak v={t.streak} />
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <p className="mt-6 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Sample standings shown · wire up to the league's live scoring feed
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
