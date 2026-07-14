import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import {
  ArrowUpRight, Trophy, ShieldHalf, Flame, Star, ChevronRight,
  Swords, Crown, ScrollText, CalendarDays,
} from 'lucide-react'
import { ASSETS } from '../data.js'
import { Reveal, CountUp, Embers, Eyebrow, SectionHeading } from '../ui.jsx'

const PILLARS = [
  { icon: Star, color: 'text-steel-light', ring: 'border-steel/40', label: 'Freedom', desc: 'The blue border. Every manager plays by their own strategy — free to build a dynasty or die trying.' },
  { icon: Flame, color: 'text-primary', ring: 'border-primary/40', label: 'Courage', desc: 'The red banner. It takes guts to make the trade, start the sleeper, and stake your name on the line.' },
  { icon: ShieldHalf, color: 'text-accent', ring: 'border-accent/40', label: 'Strength', desc: 'The gold backdrop. Grit and football knowledge separate the legends from the pretenders.' },
]

const STATS = [
  { end: 2018, label: 'Founded', prefix: '', suffix: '' },
  { end: 7, label: 'Seasons of War', suffix: '' },
  { end: 10, label: 'Managers', suffix: '' },
  { end: 1, label: 'Trophy. One.', suffix: '' },
]

const HUBS = [
  { to: '/who-we-are', icon: Swords, title: 'Who We Are', desc: 'The origin, the team, the creed.' },
  { to: '/champions-hall', icon: Crown, title: "Champions' Hall", desc: 'Names engraved in Valhalla.' },
  { to: '/standings', icon: Trophy, title: 'Weekly Standings', desc: 'The current race for glory.' },
  { to: '/bylaws', icon: ScrollText, title: 'The Bylaws', desc: 'The law of the land.' },
  { to: '/events', icon: CalendarDays, title: 'Events', desc: 'Draft day to the Victory Bowl.' },
]

function Hero() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.h-eyebrow', { y: 20, opacity: 0, duration: 0.9, delay: 0.2, ease: 'power3.out' })
      gsap.from('.h-line', { y: 60, opacity: 0, duration: 1.1, delay: 0.35, stagger: 0.12, ease: 'power3.out' })
      gsap.from('.h-sub', { y: 24, opacity: 0, duration: 0.9, delay: 0.7, ease: 'power3.out' })
      gsap.from('.h-cta', { y: 24, opacity: 0, duration: 0.8, delay: 0.9, stagger: 0.12, ease: 'power3.out' })
      gsap.from('.h-logo', { scale: 0.8, opacity: 0, duration: 1.4, delay: 0.3, ease: 'power2.out' })
      gsap.to('.h-logo', { y: -14, duration: 4, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1.6 })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative min-h-[100dvh] overflow-hidden">
      <img src={ASSETS.field} alt="" className="absolute inset-0 h-full w-full object-cover brightness-[0.28]" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
      <div className="absolute inset-0 bg-gradient-to-tr from-background via-transparent to-primary/10" />
      <div className="absolute inset-0 field-lines opacity-60" />
      <Embers count={26} />

      <div className="relative z-10 mx-auto grid min-h-[100dvh] max-w-7xl grid-cols-1 items-center gap-8 px-6 pb-16 pt-28 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:px-16">
        <div>
          <p className="h-eyebrow">
            <Eyebrow>Est. 2018 · Fantasy Football</Eyebrow>
          </p>
          <h1 className="mt-6 font-impact uppercase leading-[0.86] tracking-tight">
            <span className="h-line block text-6xl text-ink sm:text-7xl lg:text-8xl stencil-shadow">Where</span>
            <span className="h-line block text-6xl sm:text-7xl lg:text-8xl gold-text stencil-shadow">Legends</span>
            <span className="h-line block text-6xl text-ink sm:text-7xl lg:text-8xl stencil-shadow">Are Born</span>
          </h1>
          <p className="h-sub mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Test your grit and football knowledge to achieve the highest honor in life — the Victory League Trophy.
            Forge your path to glory. Your name can forever be engraved in the halls of Valhalla.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/standings"
              className="h-cta magnetic-btn inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold uppercase tracking-wide text-white shadow-lg shadow-primary/30"
            >
              View Standings <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/who-we-are"
              className="h-cta magnetic-btn inline-flex items-center gap-2 rounded-full glass px-6 py-3.5 font-semibold uppercase tracking-wide text-ink"
            >
              Our Story
            </Link>
          </div>
          <p className="h-sub mt-8 font-serif text-xl italic text-accent/90">"This is the way."</p>
        </div>

        <div className="relative hidden lg:flex items-center justify-center">
          <div className="absolute h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute h-96 w-96 rounded-full border border-accent/20" />
          <img src={ASSETS.logo} alt="Victory League crest" className="h-logo relative w-[26rem] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]" />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 z-10 hidden justify-center sm:flex">
        <span className="animate-pulse font-mono text-[11px] uppercase tracking-[0.3em] text-muted">Scroll ↓</span>
      </div>
    </section>
  )
}

function Stats() {
  return (
    <section className="relative border-y border-divider bg-surface/40">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-divider sm:grid-cols-4 sm:divide-y-0">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 90} className="px-6 py-10 text-center sm:py-14">
            <div className="font-impact text-4xl text-ink sm:text-6xl">
              <CountUp end={s.end} prefix={s.prefix} suffix={s.suffix} />
            </div>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Intro() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
        <Reveal className="relative">
          <div className="overflow-hidden rounded-4xl border border-divider bg-deep">
            <img src={ASSETS.banner} alt="Victory League crest" className="aspect-[3/2] w-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden rounded-2xl border border-accent/30 bg-deep px-5 py-4 shadow-xl sm:block">
            <p className="font-impact text-2xl text-accent">Since 2018</p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted">This is the way</p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <SectionHeading
            eyebrow="Who We Are"
            title={<>The Greatest League<br />Known to Man</>}
          />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            <p>
              Victory League is a fantasy football league founded in 2018 by our beloved leader,
              Commissioner Joshua Noonan. Under his leadership, the league evolved into the greatest fantasy
              football league known to man.
            </p>
            <p>
              Many others have tried to lead — and ultimately failed. They lacked the willpower and football
              knowledge to host such a league. Some choose the C.E.O. life, enjoying their swimming pools. Not our
              Commissioner. He is here for you.
            </p>
          </div>
          <Link
            to="/who-we-are"
            className="mt-8 inline-flex items-center gap-2 font-semibold uppercase tracking-wide text-accent lift-on-hover"
          >
            Read the full story <ChevronRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

function Pillars() {
  return (
    <section className="relative border-y border-divider bg-deep py-24 sm:py-32">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <Reveal className="text-center">
          <SectionHeading
            center
            eyebrow="The Crest"
            title="Freedom · Courage · Strength"
            sub="The Victory League crest is a symbol of strength and determination — each color a vow the warrior spirit is built on."
          />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal key={p.label} delay={i * 110}>
              <div className="card card-hover h-full rounded-4xl p-8">
                <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl border ${p.ring} bg-surface`}>
                  <p.icon className={`h-7 w-7 ${p.color}`} strokeWidth={2.2} />
                </div>
                <h3 className="mt-6 font-impact text-3xl uppercase text-ink">{p.label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function TeamBand() {
  return (
    <section className="relative">
      <div className="relative h-[440px] overflow-hidden sm:h-[560px]">
        <img
          src={ASSETS.team}
          alt="Victory League managers"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-background/70" />
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-12 sm:px-10 lg:px-16">
          <Reveal>
            <Eyebrow>The Brotherhood</Eyebrow>
            <h2 className="mt-4 font-impact text-4xl uppercase text-ink sm:text-6xl stencil-shadow">
              Ten Managers. <span className="gold-text">One Trophy.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm text-muted sm:text-base">
              Every season, they line up for war. Only one walks away a legend.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Commissioner() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <Embers count={14} className="opacity-60" />
      <div className="relative mx-auto max-w-4xl px-6 text-center sm:px-10">
        <Reveal>
          <Eyebrow className="justify-center">All Glory to the Commissioner</Eyebrow>
          <h2 className="mt-6 font-impact text-4xl uppercase leading-tight text-ink sm:text-6xl">
            Architect of Order.<br />
            <span className="gold-text">Guardian of the League.</span>
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            From his eternal command post, the Commissioner oversees the league with unquestioned authority and
            unmatched football wisdom. Every manager is equal under the bylaws, enforced with unwavering discipline.
            No favoritism. No corruption. Only order, balance, and competitive purity.
          </p>
          <blockquote className="mx-auto mt-10 max-w-xl font-serif text-2xl italic text-accent sm:text-3xl">
            "Championships are earned, not given. Long live the Commissioner."
          </blockquote>
        </Reveal>
      </div>
    </section>
  )
}

function Explore() {
  return (
    <section className="relative border-t border-divider bg-surface/30 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <Reveal>
          <SectionHeading eyebrow="Enter the League" title="Explore the Arena" />
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden rounded-4xl border border-divider bg-divider sm:grid-cols-2 lg:grid-cols-3">
          {HUBS.map((h, i) => (
            <Reveal key={h.to} delay={i * 70}>
              <Link
                to={h.to}
                className="group relative flex h-full flex-col justify-between gap-8 bg-background p-8 transition-colors hover:bg-surface"
              >
                <div className="flex items-start justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-divider bg-surface text-accent transition-colors group-hover:border-accent/40">
                    <h.icon className="h-6 w-6" strokeWidth={2.2} />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-muted transition-all group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-ink">{h.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{h.desc}</p>
                </div>
              </Link>
            </Reveal>
          ))}
          <Reveal delay={HUBS.length * 70}>
            <div className="relative flex h-full flex-col justify-between gap-8 bg-gradient-to-br from-primary to-primary-dark p-8">
              <Flame className="h-8 w-8 text-white/90" />
              <div>
                <h3 className="font-impact text-2xl uppercase text-white">Forge Your Legend</h3>
                <p className="mt-1.5 text-sm text-white/80">The path to glory starts here.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Intro />
      <Pillars />
      <TeamBand />
      <Commissioner />
      <Explore />
    </>
  )
}
