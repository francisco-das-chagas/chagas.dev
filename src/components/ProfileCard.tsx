import { useState } from 'react'
import {
  MessageCircle,
  LayoutGrid,
  Smartphone,
  FileCode,
  Server,
  PenTool,
  Globe,
} from 'lucide-react'

const SKILLS = [
  { icon: LayoutGrid, label: 'Dashboard UI' },
  { icon: Smartphone, label: 'App Design' },
  { icon: FileCode, label: 'TypeScript' },
  { icon: Server, label: 'Node.js' },
  { icon: PenTool, label: 'Figma' },
  { icon: Globe, label: 'Front End' },
]

const TESTIMONIALS = [
  {
    quote:
      '"Chagas entregou um trabalho excepcional com grande atenção aos detalhes e à experiência do usuário. O código é limpo, escalável e sempre entregue no prazo. Muito recomendado!"',
    name: 'João Ferreira',
    role: 'CEO & Fundador na StartupBR',
    initial: 'J',
  },
  {
    quote:
      '"Trabalhar com Chagas foi um prazer. Ele entendeu os requisitos perfeitamente e entregou um produto lindo e funcional, superando todas as expectativas."',
    name: 'Maria Santos',
    role: 'Product Manager na TechCo',
    initial: 'M',
  },
  {
    quote:
      '"O nível técnico e criativo do Chagas é impressionante. Ele transforma ideias complexas em interfaces simples e elegantes com muita velocidade."',
    name: 'Rafael Oliveira',
    role: 'CTO na InovaTech',
    initial: 'R',
  },
]

export function ProfileCard() {
  const [testimonialIdx, setTestimonialIdx] = useState(0)
  const testimonial = TESTIMONIALS[testimonialIdx]

  return (
    <div
      className="rounded-xl p-5 flex flex-col gap-5 h-full"
      style={{
        background: '#161616',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {/* Avatar + Name */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <div 
            className="absolute inset-0 rounded-full opacity-60 backdrop-blur-xl animate-pulse"
            style={{
              background: '#adff2f',
              filter: 'blur(16px)'
            }}
          />
          <img
            src="/profile.png"
            alt="Chagas"
            className="w-16 h-16 rounded-full shrink-0 object-cover relative z-10"
            style={{ border: '2px solid rgba(173,255,47,0.4)' }}
          />
        </div>
        <div>
          <h1 className="text-white font-bold text-xl leading-tight">Chagas</h1>
          <p className="text-xs font-semibold" style={{ color: '#adff2f' }}>
            .dev
          </p>
        </div>
      </div>

      {/* Bio */}
      <div className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>
        <p>Eu amo construir e... construir.</p>
        <p>Desenvolvedor Full Stack, Designer e Criador.</p>
        <p className="mt-1.5">
          Fundador da{' '}
          <span className="font-medium" style={{ color: 'rgba(255,255,255,0.80)' }}>
            Chagas.dev Studio
          </span>
        </p>
      </div>

      {/* CTA Button */}
      <button
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium w-fit transition-all duration-200"
        style={{
          border: '1px solid rgba(173,255,47,0.5)',
          color: '#ffffff',
          background: 'transparent',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'rgba(173,255,47,0.08)'
          e.currentTarget.style.borderColor = 'rgba(173,255,47,0.8)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'transparent'
          e.currentTarget.style.borderColor = 'rgba(173,255,47,0.5)'
        }}
      >
        <MessageCircle size={15} strokeWidth={1.5} style={{ color: '#adff2f' }} />
        Discusse um Projeto
      </button>

      {/* Skills */}
      <div className="flex flex-wrap gap-2">
        {SKILLS.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs cursor-default transition-colors duration-150"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.07)',
              color: 'rgba(255,255,255,0.55)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.07)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
            }}
          >
            <Icon size={11} strokeWidth={1.5} style={{ color: 'rgba(255,255,255,0.35)' }} />
            {label}
          </div>
        ))}
      </div>

      {/* Testimonial */}
      <div className="mt-auto">
        <div
          className="rounded-xl p-4"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <p
            className="text-xs leading-relaxed italic"
            style={{ color: 'rgba(255,255,255,0.65)' }}
          >
            {testimonial.quote}
          </p>

          <div className="flex items-center gap-2 mt-3">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
              style={{
                background: 'rgba(173,255,47,0.15)',
                color: '#adff2f',
              }}
            >
              {testimonial.initial}
            </div>
            <div>
              <p className="text-xs font-semibold" style={{ color: 'rgba(255,255,255,0.8)' }}>
                {testimonial.name}
              </p>
              <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.35)' }}>
                {testimonial.role}
              </p>
            </div>
          </div>
        </div>

        {/* Pagination dots */}
        <div className="flex items-center justify-center gap-1.5 mt-3">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setTestimonialIdx(i)}
              className="rounded-full transition-all duration-200"
              style={{
                width: i === testimonialIdx ? '16px' : '6px',
                height: '6px',
                background: i === testimonialIdx ? '#adff2f' : 'rgba(255,255,255,0.2)',
              }}
              aria-label={`Depoimento ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
