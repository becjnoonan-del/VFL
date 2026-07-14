import { useEffect, useRef, useState } from 'react'

// Wraps children and fades/slides them in when scrolled into view.
export function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.style.transitionDelay = `${delay}ms`
            el.classList.add('is-visible')
            io.unobserve(el)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [delay])
  return (
    <Tag ref={ref} className={`reveal ${className}`}>
      {children}
    </Tag>
  )
}

// Counts up to `end` when scrolled into view.
export function CountUp({ end, suffix = '', prefix = '', duration = 1800, className = '' }) {
  const ref = useRef(null)
  const [val, setVal] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const start = performance.now()
          const tick = (now) => {
            const p = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - p, 3)
            setVal(Math.round(eased * end))
            if (p < 1) raf = requestAnimationFrame(tick)
          }
          raf = requestAnimationFrame(tick)
          io.unobserve(el)
        }
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [end, duration])
  return (
    <span ref={ref} className={className}>
      {prefix}
      {val.toLocaleString()}
      {suffix}
    </span>
  )
}

// Signature animation: rising embers (Valhalla / warrior fire).
export function Embers({ count = 22, className = '' }) {
  const embers = Array.from({ length: count }, (_, i) => {
    const size = 2 + (i % 4) * 1.5
    const seed = (i * 97) % 100
    return {
      left: `${(seed / 100) * 100}%`,
      width: `${size}px`,
      height: `${size}px`,
      '--dur': `${5 + (seed % 5)}s`,
      '--delay': `${(seed % 10) * 0.6}s`,
      '--drift': `${(seed % 2 ? 1 : -1) * (10 + (seed % 40))}px`,
    }
  })
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {embers.map((s, i) => (
        <span key={i} className="ember" style={s} />
      ))}
    </div>
  )
}

// Consistent interior-page header band.
export function PageHero({ eyebrow, title, sub, image }) {
  return (
    <section className="relative overflow-hidden border-b border-divider pt-36 pb-16 sm:pt-44 sm:pb-20">
      {image && (
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover brightness-[0.2]" />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      <div className="absolute inset-0 field-lines opacity-50" />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-5 font-impact uppercase leading-[0.9] tracking-tight text-5xl text-ink sm:text-7xl lg:text-8xl stencil-shadow">
            {title}
          </h1>
          {sub && <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{sub}</p>}
        </Reveal>
      </div>
    </section>
  )
}

export function Eyebrow({ children, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.28em] text-accent ${className}`}>
      <span className="h-px w-6 bg-accent/60" />
      {children}
    </span>
  )
}

// Standard section header block.
export function SectionHeading({ eyebrow, title, sub, center = false, light = false }) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-3xl`}>
      {eyebrow && <Eyebrow className={center ? 'justify-center' : ''}>{eyebrow}</Eyebrow>}
      <h2
        className={`mt-5 font-display font-bold uppercase tracking-tight leading-[0.95] text-4xl sm:text-5xl lg:text-6xl ${
          light ? 'text-ink' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {sub && <p className="mt-5 text-base sm:text-lg leading-relaxed text-muted">{sub}</p>}
    </div>
  )
}
