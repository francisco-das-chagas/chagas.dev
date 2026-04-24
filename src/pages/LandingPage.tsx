import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, MessageCircle, Github, Linkedin, ExternalLink } from 'lucide-react'
import {
  SiReact, SiTypescript, SiNodedotjs, SiLaravel,
  SiNextdotjs, SiTailwindcss, SiPostgresql, SiFigma
} from 'react-icons/si'
import { Logo } from '../components/Logo'
import { AboutPage } from './AboutPage'
import { ContactPage } from './ContactPage'

gsap.registerPlugin(ScrollTrigger)

const ROLES = ['Full Stack Developer', 'UI/UX Designer', 'Criador de Produtos']

const STATS = [
  { value: 8,   suffix: '+', label: 'Projetos' },
  { value: 3,   suffix: '',  label: 'Anos de exp.' },
  { value: 10,  suffix: '+', label: 'Clientes' },
  { value: 100, suffix: '%', label: 'Dedicação' },
]

const TECH_PILLS = [
  { label: 'React',      color: '#61dafb', Icon: SiReact },
  { label: 'TypeScript', color: '#3178c6', Icon: SiTypescript },
  { label: 'Node.js',    color: '#84cc16', Icon: SiNodedotjs },
  { label: 'Laravel',    color: '#ff2d20', Icon: SiLaravel },
  { label: 'Next.js',    color: '#e2e8f0', Icon: SiNextdotjs },
  { label: 'Tailwind',   color: '#38bdf8', Icon: SiTailwindcss },
  { label: 'PostgreSQL', color: '#5b9bd5', Icon: SiPostgresql },
  { label: 'Figma',      color: '#e879f9', Icon: SiFigma },
]

const FEATURED = [
  { title: 'Connect Valley',     tech: 'Plataforma Institucional', link: 'https://connectvaley.com.br/',            image: '/connectvaley.jpg', gradient: 'linear-gradient(135deg,#001a1a,#000f0f)', accent: '#06b6d4', glow: 'rgba(6,182,212,0.22)'   },
  { title: 'Connect Valley App', tech: 'Aplicação Web',            link: 'https://connect-valley-app.vercel.app/',  image: '/connectvalleyapp.jpg', gradient: 'linear-gradient(135deg,#0d0018,#06000f)', accent: '#a855f7', glow: 'rgba(168,85,247,0.22)'  },
  { title: 'RF Group',           tech: 'Corporate Platform',       link: 'https://rfgroup.vercel.app/',             image: '/rfgroup.jpg', gradient: 'linear-gradient(135deg,#1a0800,#0f0500)', accent: '#f97316', glow: 'rgba(249,115,22,0.22)' },
]

export function LandingPage() {
  const containerRef  = useRef<HTMLDivElement>(null)
  const cursorGlowRef = useRef<HTMLDivElement>(null)
  const roleRef       = useRef<HTMLParagraphElement>(null)
  const roleIdxRef    = useRef(0)

  /* ── Cursor glow follow ── */
  useGSAP(() => {
    const onMove = (e: MouseEvent) => {
      gsap.to(cursorGlowRef.current, {
        left: e.clientX,
        top:  e.clientY,
        duration: 1.4,
        ease: 'power3.out',
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  /* ── Main animations ── */
  useGSAP(() => {
    /* 1. Entrance timeline */
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    tl.from('.l-nav',      { y: -56, opacity: 0, duration: 0.75 })
      .from('.l-badge',    { y: 32,  opacity: 0, duration: 0.6  }, '-=0.35')
      .from('.l-chagas',   { yPercent: 120, duration: 1,   ease: 'power4.out' }, '-=0.25')
      .from('.l-dotdev',   { yPercent: 120, duration: 1,   ease: 'power4.out' }, '-=0.82')
      .from('.l-role',     { y: 16,  opacity: 0, duration: 0.5  }, '-=0.35')
      .from('.l-sub',      { y: 16,  opacity: 0, duration: 0.5  }, '-=0.3')
      .from('.l-cta',      { y: 20,  opacity: 0, duration: 0.5, stagger: 0.12 }, '-=0.3')
      .from('.l-pill',     { scale: 0, opacity: 0, duration: 0.4, stagger: 0.05, ease: 'back.out(2)' }, '-=0.25')
      .from('.l-stat',     { y: 22,  opacity: 0, duration: 0.4, stagger: 0.09 }, '-=0.15')

    /* 2. Stats count-up */
    document.querySelectorAll<HTMLElement>('.l-stat-value').forEach((el) => {
      const target = Number(el.dataset.value)
      const suffix = el.dataset.suffix ?? ''
      const obj = { val: 0 }
      gsap.to(obj, {
        val: target,
        duration: 1.6,
        ease: 'power2.out',
        delay: 1.7,
        onUpdate() { el.textContent = Math.round(obj.val) + suffix },
      })
    })

    /* 3. Tech pills — continuous float */
    gsap.utils.toArray<HTMLElement>('.l-pill').forEach((pill, i) => {
      gsap.to(pill, {
        y: i % 2 === 0 ? -8 : 8,
        duration: 1.9 + i * 0.15,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.13,
      })
    })

    /* 4. Role text cycling via GSAP */
    const cycleRole = () => {
      const el = roleRef.current
      if (!el) return
      gsap.to(el, {
        opacity: 0, y: -12, duration: 0.3, ease: 'power2.in',
        onComplete() {
          roleIdxRef.current = (roleIdxRef.current + 1) % ROLES.length
          el.textContent = ROLES[roleIdxRef.current]
          gsap.fromTo(el,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
          )
        },
      })
    }
    const roleTimer = setInterval(cycleRole, 2800)

    /* 5. Featured cards — ScrollTrigger */
    gsap.from('.l-featured-label', {
      scrollTrigger: { trigger: '.l-featured', start: 'top 88%' },
      opacity: 0, duration: 0.6,
    })
    gsap.from('.l-featured-card', {
      scrollTrigger: { trigger: '.l-featured', start: 'top 84%' },
      y: 55, opacity: 0, duration: 0.7, stagger: 0.16, ease: 'power3.out',
    })
    gsap.from('.l-see-all', {
      scrollTrigger: { trigger: '.l-featured', start: 'top 70%' },
      opacity: 0, y: 12, duration: 0.5, delay: 0.4,
    })

    return () => clearInterval(roleTimer)
  }, { scope: containerRef })

  return (
    <div
      ref={containerRef}
      className="min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse 55% 80% at -10% 40%, rgba(0,170,70,0.28) 0%, transparent 60%),
          radial-gradient(ellipse 50% 70% at 110% 40%, rgba(140,255,0,0.14) 0%, transparent 60%),
          radial-gradient(ellipse 70% 50% at 50% 110%, rgba(0,100,40,0.18) 0%, transparent 60%),
          #070d09
        `,
      }}
    >
      {/* Grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Cursor glow */}
      <div
        ref={cursorGlowRef}
        className="pointer-events-none fixed"
        style={{
          width: 560,
          height: 560,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(173,255,47,0.055) 0%, transparent 70%)',
          transform: 'translate(-50%,-50%)',
          top: -280,
          left: -280,
          zIndex: 1,
          mixBlendMode: 'screen',
        }}
      />

      {/* ── Navbar ── */}
      <header
        className="l-nav relative z-10 flex items-center justify-between px-6 py-4"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
      >
        <Logo size="md" />

        <nav className="hidden md:flex items-center gap-1">
          <a
            href="#sobre"
            className="text-sm px-3 py-1.5 rounded-full transition-all duration-200 cursor-pointer"
            style={{ color: 'rgba(255,255,255,0.5)' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color      = 'rgba(255,255,255,0.9)'
              e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color      = 'rgba(255,255,255,0.5)'
              e.currentTarget.style.background = 'transparent'
            }}
          >
            Sobre
          </a>
          <Link
            to="/projetos"
            className="text-sm px-3 py-1.5 rounded-full transition-all duration-200 cursor-pointer"
            style={{ color: 'rgba(255,255,255,0.5)' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color      = 'rgba(255,255,255,0.9)'
              e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color      = 'rgba(255,255,255,0.5)'
              e.currentTarget.style.background = 'transparent'
            }}
          >
            Projetos
          </Link>
          <a
            href="#contato"
            className="text-sm px-3 py-1.5 rounded-full transition-all duration-200 cursor-pointer"
            style={{ color: 'rgba(255,255,255,0.5)' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color      = 'rgba(255,255,255,0.9)'
              e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color      = 'rgba(255,255,255,0.5)'
              e.currentTarget.style.background = 'transparent'
            }}
          >
            Contato
          </a>
        </nav>

        <div className="flex items-center gap-2">
          {[
            { icon: Github,   href: 'https://github.com/francisco-das-chagas' },
            { icon: Linkedin, href: 'https://www.linkedin.com/in/f-chagas-dutra/' },
          ].map(({ icon: Icon, href }, i) => (
            <a
              key={i} href={href} target="_blank" rel="noreferrer"
              className="flex items-center justify-center w-8 h-8 rounded-full transition-colors"
              style={{ color: 'rgba(255,255,255,0.4)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}
            >
              <Icon size={16} strokeWidth={1.5} />
            </a>
          ))}
          <Link
            to="/app"
            className="flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-full transition-all duration-200"
            style={{
              background:   'rgba(173,255,47,0.10)',
              border:       '1px solid rgba(173,255,47,0.25)',
              color:        '#adff2f',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background    = 'rgba(173,255,47,0.18)'
              e.currentTarget.style.borderColor   = 'rgba(173,255,47,0.5)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background    = 'rgba(173,255,47,0.10)'
              e.currentTarget.style.borderColor   = 'rgba(173,255,47,0.25)'
            }}
          >
            Ver Portfolio
            <ArrowRight size={14} strokeWidth={2} />
          </Link>
        </div>
      </header>

      {/* ── Hero ── */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-16 text-center">

        {/* Hollow background text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none opacity-[0.03] z-[-1]">
          <h1 className="text-[14vw] font-black uppercase leading-none text-transparent whitespace-nowrap" style={{ WebkitTextStroke: '3px white' }}>
            DEVELOPER
          </h1>
        </div>

        {/* Status badge */}
        <div
          className="l-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-8"
          style={{
            background: 'rgba(173,255,47,0.08)',
            border:     '1px solid rgba(173,255,47,0.2)',
            color:      '#adff2f',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
          Disponível para novos projetos
        </div>

        {/* Headline — mask reveal */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-black leading-none tracking-tight mb-4">
          <span style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', paddingBottom: '0.2em', marginBottom: '-0.2em' }}>
            <span className="l-chagas inline-block text-white">Chagas</span>
          </span>
          <span style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', paddingBottom: '0.2em', marginBottom: '-0.2em' }}>
            <span className="l-dotdev inline-block" style={{ color: '#adff2f' }}>.dev</span>
          </span>
        </h1>

        {/* Role (GSAP-driven cycling) */}
        <div className="l-role h-8 flex items-center justify-center mb-6">
          <p
            ref={roleRef}
            className="text-lg sm:text-xl font-medium"
            style={{ color: 'rgba(255,255,255,0.55)' }}
          >
            {ROLES[0]}
          </p>
        </div>

        {/* Subtitle */}
        <p
          className="l-sub text-sm sm:text-base leading-relaxed max-w-lg mb-10"
          style={{ color: 'rgba(255,255,255,0.4)' }}
        >
          Transformo ideias em experiências digitais elegantes e funcionais.
          <br className="hidden sm:block" />
          Do design ao deploy, de ponta a ponta.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-14">
          <Link
            to="/projetos"
            className="l-cta flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200"
            style={{ background: '#adff2f', color: '#0a0a0a' }}
            onMouseEnter={(e) => {
              gsap.to(e.currentTarget, { scale: 1.04, duration: 0.2 })
              e.currentTarget.style.background = '#c8ff5a'
            }}
            onMouseLeave={(e) => {
              gsap.to(e.currentTarget, { scale: 1, duration: 0.2 })
              e.currentTarget.style.background = '#adff2f'
            }}
          >
            Ver Projetos
            <ExternalLink size={14} strokeWidth={2} />
          </Link>
          <a
            href="#contato"
            className="l-cta flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-200"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border:     '1px solid rgba(255,255,255,0.1)',
              color:      'rgba(255,255,255,0.7)',
            }}
            onMouseEnter={(e) => {
              gsap.to(e.currentTarget, { scale: 1.04, duration: 0.2 })
              e.currentTarget.style.color = '#fff'
              e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
            }}
            onMouseLeave={(e) => {
              gsap.to(e.currentTarget, { scale: 1, duration: 0.2 })
              e.currentTarget.style.color = 'rgba(255,255,255,0.7)'
              e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
            }}
          >
            <MessageCircle size={14} strokeWidth={1.5} />
            Entrar em Contato
          </a>
        </div>

        {/* Tech pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 max-w-lg mb-14">
          {TECH_PILLS.map(({ label, color, Icon }) => (
            <div
              key={label}
              title={label}
              className="l-pill flex items-center justify-center w-11 h-11 rounded-full cursor-default transition-colors duration-300"
              style={{
                background: `${color}15`,
                border:     `1px solid ${color}30`,
                color:      color,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `${color}25`
                e.currentTarget.style.borderColor = `${color}50`
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = `${color}15`
                e.currentTarget.style.borderColor = `${color}30`
              }}
            >
              <Icon size={20} />
            </div>
          ))}
        </div>

        {/* Stats */}
        <div
          className="flex items-center rounded-2xl overflow-hidden"
          style={{ border: '1px solid rgba(255,255,255,0.07)' }}
        >
          {STATS.map(({ value, suffix, label }, i) => (
            <div
              key={label}
              className="l-stat flex flex-col items-center px-7 py-4"
              style={{
                background:   'rgba(255,255,255,0.03)',
                borderRight:  i < STATS.length - 1 ? '1px solid rgba(255,255,255,0.07)' : 'none',
              }}
            >
              <span
                className="l-stat-value text-2xl font-black"
                data-value={value}
                data-suffix={suffix}
                style={{ color: '#adff2f' }}
              >
                {value}{suffix}
              </span>
              <span
                className="text-[11px] mt-0.5 whitespace-nowrap"
                style={{ color: 'rgba(255,255,255,0.4)' }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </main>

      {/* ── Featured Work ── */}
      <section className="l-featured relative z-10 px-4 pb-16">
        <div className="max-w-4xl mx-auto">
          <div className="l-featured-label flex items-center gap-3 mb-5">
            <div className="h-px flex-1" style={{ background: 'rgba(255,255,255,0.06)' }} />
            <span
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: 'rgba(255,255,255,0.25)' }}
            >
              Trabalhos em Destaque
            </span>
            <div className="h-px flex-1" style={{ background: 'rgba(255,255,255,0.06)' }} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {FEATURED.map((p) => (
              <div
                key={p.title}
                onClick={() => window.open(p.link, '_blank')}
                className="l-featured-card group rounded-[2rem] overflow-hidden cursor-pointer backdrop-blur-2xl"
                style={{
                  background:  p.gradient,
                  border:      '1px solid rgba(255,255,255,0.06)',
                  aspectRatio: '4/3',
                  position:    'relative',
                }}
                onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.03, duration: 0.3, ease: 'power2.out' })}
                onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1,    duration: 0.3, ease: 'power2.out' })}
              >
                {p.image && (
                  <img 
                    src={p.image} 
                    alt={p.title} 
                    className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500"
                  />
                )}
                <div
                  className="absolute inset-0 opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(ellipse 60% 60% at 30% 30%, ${p.glow} 0%, transparent 70%)`,
                  }}
                />
                <div
                  className="absolute inset-0 opacity-100 transition-all duration-300 flex flex-col justify-end p-4"
                  style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)' }}
                >
                  <p className="text-white font-semibold text-sm flex items-center gap-2">
                    {p.title}
                    <ExternalLink size={12} className="opacity-60" />
                  </p>
                  <p className="text-[11px] mt-0.5" style={{ color: p.accent }}>{p.tech}</p>
                </div>
                <div
                  className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full"
                  style={{ background: p.accent, opacity: 0.6 }}
                />
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <Link
              to="/projetos"
              className="l-see-all flex items-center gap-2 text-sm transition-colors"
              style={{ color: 'rgba(255,255,255,0.4)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#adff2f')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}
            >
              Ver todos os projetos
              <ArrowRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Sobre Mim ── */}
      <section id="sobre" className="relative z-10 px-4 pb-16 pt-8 mt-[-32px]">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <div className="h-px flex-1" style={{ background: 'rgba(255,255,255,0.06)' }} />
            <span
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: 'rgba(255,255,255,0.25)' }}
            >
              Sobre Mim
            </span>
            <div className="h-px flex-1" style={{ background: 'rgba(255,255,255,0.06)' }} />
          </div>
          <AboutPage />
        </div>
      </section>

      {/* ── Contato ── */}
      <section id="contato" className="relative z-10 px-4 pb-32 pt-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <div className="h-px flex-1" style={{ background: 'rgba(255,255,255,0.06)' }} />
            <span
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: 'rgba(255,255,255,0.25)' }}
            >
              Contato
            </span>
            <div className="h-px flex-1" style={{ background: 'rgba(255,255,255,0.06)' }} />
          </div>
          <ContactPage />
        </div>
      </section>
    </div>
  )
}
