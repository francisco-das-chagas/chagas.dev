import { Download, Github, Linkedin } from 'lucide-react'
import { PageTransition } from '../components/PageTransition'

const STACK = [
  {
    category: 'Frontend',
    color: '#60a5fa',
    items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Vite'],
  },
  {
    category: 'Backend',
    color: '#34d399',
    items: ['Node.js', 'Express', 'REST APIs'],
  },
  {
    category: 'Banco de Dados',
    color: '#f59e0b',
    items: ['PostgreSQL', 'MySQL'],
  },
  {
    category: 'Ferramentas',
    color: '#a78bfa',
    items: ['Git', 'Docker', 'Figma'],
  },
]

const EXPERIENCE = [
  {
    period: 'Ago 2024 – Presente',
    role: 'Desenvolvedor Fullstack',
    company: 'RFeitosa Advogados Associados',
    description:
      'Liderança técnica no desenvolvimento do ecossistema Connect Valley 2026. Arquitetura de sincronização de APIs via Vercel Cron Jobs, mapa interativo SVG e fluxo de patrocínio com checkout PIX.',
    active: true,
  },
]

const SOCIALS = [
  { icon: Github, label: 'GitHub', handle: '@chagas-dev', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', handle: 'in/chagas', href: '#' },
]

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2
        className="text-xs font-semibold uppercase tracking-widest mb-4"
        style={{ color: 'rgba(255,255,255,0.3)' }}
      >
        {title}
      </h2>
      {children}
    </div>
  )
}

export function AboutPage() {
  return (
    <PageTransition>
    <div className="flex flex-col lg:flex-row gap-3 p-3">
      {/* Left — Profile */}
      <div className="w-full lg:w-[320px] shrink-0 flex flex-col gap-3">
        {/* Avatar + name */}
        <div
          className="rounded-[2rem] p-6 flex flex-col items-center text-center gap-4"
          style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="relative">
            <div 
              className="absolute inset-0 rounded-full opacity-60 backdrop-blur-xl animate-pulse"
              style={{
                background: '#adff2f',
                filter: 'blur(20px)'
              }}
            />
            <img
              src="/profile.png"
              alt="Chagas"
              className="w-20 h-20 rounded-full shrink-0 object-cover relative z-10"
              style={{ border: '2px solid rgba(173,255,47,0.4)' }}
            />
          </div>
          <div>
            <h1 className="text-white font-bold text-2xl">Chagas</h1>
            <p className="text-sm font-medium mt-0.5" style={{ color: '#adff2f' }}>
              Full Stack Developer
            </p>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>
            Desenvolvedor apaixonado por criar experiências digitais elegantes e
            funcionais. Combino design e código para construir produtos que as
            pessoas adoram usar.
          </p>
          <div
            className="w-full rounded-lg px-3 py-2 flex items-center justify-between text-xs"
            style={{ background: 'rgba(173,255,47,0.06)', border: '1px solid rgba(173,255,47,0.12)' }}
          >
            <span style={{ color: 'rgba(255,255,255,0.5)' }}>Disponível para projetos</span>
            <span
              className="flex items-center gap-1.5 font-medium"
              style={{ color: '#adff2f' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              Online
            </span>
          </div>

          <button
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-colors"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: 'rgba(255,255,255,0.7)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.08)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
          >
            <Download size={14} strokeWidth={1.5} />
            Baixar Currículo
          </button>
        </div>

        {/* Socials */}
        <div
          className="rounded-[2rem] p-5 flex flex-col gap-3"
          style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <h2
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: 'rgba(255,255,255,0.3)' }}
          >
            Redes Sociais
          </h2>
          {SOCIALS.map(({ icon: Icon, label, handle, href }) => (
            <a
              key={label}
              href={href}
              className="flex items-center gap-3 group"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors"
                style={{ background: 'rgba(255,255,255,0.05)' }}
              >
                <Icon size={14} strokeWidth={1.5} className="text-white/50 group-hover:text-white/80 transition-colors" />
              </div>
              <div>
                <p className="text-xs font-medium text-white/70 group-hover:text-white transition-colors">
                  {label}
                </p>
                <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  {handle}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Right — Stack + Experience */}
      <div className="flex-1 min-w-0 flex flex-col gap-3">
        {/* Tech Stack */}
        <div
          className="rounded-[2rem] p-5 flex flex-col gap-5"
          style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <Section title="Tech Stack">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {STACK.map(({ category, color, items }) => (
                <div key={category}>
                  <p className="text-xs font-semibold mb-2" style={{ color }}>
                    {category}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {items.map((item) => (
                      <span
                        key={item}
                        className="text-xs px-2.5 py-1 rounded-lg"
                        style={{
                          background: `${color}10`,
                          border: `1px solid ${color}20`,
                          color: 'rgba(255,255,255,0.65)',
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </div>

        {/* Experience */}
        <div
          className="rounded-[2rem] p-5 flex flex-col gap-5"
          style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <Section title="Experiência">
            <div className="flex flex-col gap-4">
              {EXPERIENCE.map((exp, i) => (
                <div key={i} className="flex gap-4">
                  {/* Timeline dot + line */}
                  <div className="flex flex-col items-center pt-1">
                    <div
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{
                        background: exp.active ? '#adff2f' : 'rgba(255,255,255,0.2)',
                        boxShadow: exp.active ? '0 0 8px rgba(173,255,47,0.5)' : 'none',
                      }}
                    />
                    {i < EXPERIENCE.length - 1 && (
                      <div
                        className="w-px flex-1 mt-2"
                        style={{ background: 'rgba(255,255,255,0.08)', minHeight: '24px' }}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="pb-4">
                    <span
                      className="text-[11px] font-mono"
                      style={{ color: exp.active ? '#adff2f' : 'rgba(255,255,255,0.35)' }}
                    >
                      {exp.period}
                    </span>
                    <h3 className="text-white font-semibold text-sm mt-0.5">
                      {exp.role}
                    </h3>
                    <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>
                      {exp.company}
                    </p>
                    <p className="text-xs mt-2 leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </div>
      </div>
    </div>
    </PageTransition>
  )
}
