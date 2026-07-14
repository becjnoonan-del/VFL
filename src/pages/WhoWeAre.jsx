import { Link } from 'react-router-dom'
import { Flag, Flame, ShieldHalf, Trophy, ChevronRight } from 'lucide-react'
import { ASSETS } from '../data.js'
import { Reveal, PageHero, SectionHeading, Embers, Eyebrow } from '../ui.jsx'

const CREST = [
  { icon: Flag, tint: 'text-steel-light', label: 'Blue Border — Freedom' },
  { icon: Flame, tint: 'text-primary', label: 'Red Banner — Courage' },
  { icon: ShieldHalf, tint: 'text-accent', label: 'Gold Backdrop — Strength' },
]

export default function WhoWeAre() {
  return (
    <>
      <PageHero
        eyebrow="Who We Are"
        title={<>The Origin<br />of a Dynasty</>}
        sub="Founded in 2018. Built on grit. Governed by one creed — this is the way."
        image={ASSETS.field}
      />

      {/* Origin */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
          <Reveal className="order-2 lg:order-1">
            <SectionHeading eyebrow="The Beginning" title={<>Started in 2018</>} />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              <p>
                Victory League is a fantasy football league. Team managers test their grit and football knowledge to
                achieve the highest honor in life: the Victory League Trophy.
              </p>
              <p>
                It was started in 2018 by our beloved leader, Commissioner Joshua Noonan. Under his leadership, the
                league evolved into the greatest fantasy football league known to man.
              </p>
              <p>
                Many others have tried to lead the league but ultimately failed. They lacked the willpower and
                football knowledge to host such a league. Forge your path to glory and win your championship.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120} className="order-1 lg:order-2">
            <div className="relative overflow-hidden rounded-4xl border border-divider bg-deep">
              <img src={ASSETS.team} alt="Victory League managers" className="aspect-[16/10] w-full object-cover object-top" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-deep to-transparent" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* The Crest */}
      <section className="relative border-y border-divider bg-deep py-20 sm:py-28">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-16">
          <Reveal className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 -m-8 rounded-full bg-primary/15 blur-3xl" />
              <img src={ASSETS.logo} alt="Victory League crest" className="relative w-72 object-contain drop-shadow-2xl sm:w-96" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading eyebrow="The Crest" title="A Symbol of Strength" />
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
              The Victory League logo is a symbol of strength and determination. The helmet embodies the warrior
              spirit in every manager, painted in an American flag scheme — because this is the way.
            </p>
            <div className="mt-8 space-y-3">
              {CREST.map((c) => (
                <div key={c.label} className="flex items-center gap-4 rounded-2xl border border-divider bg-surface px-5 py-4">
                  <c.icon className={`h-6 w-6 ${c.tint}`} strokeWidth={2.2} />
                  <span className="font-display text-lg font-semibold uppercase tracking-wide text-ink">{c.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Creed / Commissioner */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <Embers count={16} className="opacity-60" />
        <div className="relative mx-auto max-w-4xl px-6 text-center sm:px-10">
          <Reveal>
            <Eyebrow className="justify-center">The Creed</Eyebrow>
            <h2 className="mt-6 font-impact text-4xl uppercase leading-tight text-ink sm:text-6xl">
              Order. Balance.<br />
              <span className="gold-text">Competitive Purity.</span>
            </h2>
            <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Under the benevolent leadership of the Commissioner, the Victory Fantasy League prospers. Parity is
              strong. Competition is fierce. Those who follow the rules are rewarded; those who do not are… corrected.
              To trust his wisdom is mandatory.
            </p>
            <blockquote className="mx-auto mt-10 max-w-xl font-serif text-2xl italic text-accent sm:text-3xl">
              "Your name can forever be engraved in the halls of Valhalla."
            </blockquote>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link to="/bylaws" className="magnetic-btn inline-flex items-center gap-2 rounded-full glass px-6 py-3 font-semibold uppercase tracking-wide text-ink">
                Read the Bylaws <ChevronRight className="h-4 w-4" />
              </Link>
              <Link to="/champions-hall" className="magnetic-btn inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold uppercase tracking-wide text-white shadow-lg shadow-primary/30">
                <Trophy className="h-4 w-4" /> Champions' Hall
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
