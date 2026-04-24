import { useState } from 'react'
import { Github, Linkedin, Mail, MapPin, Send, CheckCircle } from 'lucide-react'
import { PageTransition } from '../components/PageTransition'

const SOCIALS = [
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/f-chagas-dutra',
    href: 'https://github.com/francisco-das-chagas',
    color: '#e2e8f0',
  },
  {
    icon: Linkedin,
    label: 'f-chagas-dutra',
    value: 'https://www.linkedin.com/in/f-chagas-dutra/',
    href: 'https://www.linkedin.com/in/f-chagas-dutra/',
    color: '#0a66c2',
  },
  {
    icon: Mail,
    label: 'E-mail',
    value: 'f.chagasdutra18@gmail.com',
    href: 'mailto:f.chagasdutra18@gmail.com',
    color: '#adff2f',
  },
]

const SERVICES = [
  'Desenvolvimento Web Full Stack',
  'Design de Interfaces (UI/UX)',
  'APIs REST & Integrações',
  'Consultoria Técnica',
  'Revisão de Código',
]

type FormState = 'idle' | 'sending' | 'sent'

export function ContactPage() {
  const [formState, setFormState] = useState<FormState>('idle')
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setFormState('sending')
    // Simulate sending
    setTimeout(() => setFormState('sent'), 1500)
  }

  const inputStyle = {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    color: '#fff',
    outline: 'none',
  }

  const inputFocusStyle = {
    borderColor: 'rgba(173,255,47,0.4)',
    background: 'rgba(255,255,255,0.05)',
  }

  return (
    <PageTransition>
    <div className="p-3 flex flex-col lg:flex-row gap-3">
      {/* Left — Info */}
      <div className="w-full lg:w-[300px] shrink-0 flex flex-col gap-3">
        {/* Availability card */}
        <div
          className="rounded-[2rem] p-5 flex flex-col gap-4"
          style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: '#adff2f' }}
            />
            <span className="text-xs font-semibold" style={{ color: '#adff2f' }}>
              Disponível para projetos
            </span>
          </div>

          <div>
            <h1 className="text-white font-bold text-xl leading-tight">
              Vamos trabalhar juntos?
            </h1>
            <p className="text-sm mt-2 leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Estou aberto a projetos freelance, colaborações e oportunidades
              interessantes. Me envie uma mensagem!
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
            <MapPin size={12} strokeWidth={1.5} />
            Brasil — Atendimento remoto
          </div>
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
            Contato Direto
          </h2>
          {SOCIALS.map(({ icon: Icon, label, value, href, color }) => (
            <a
              key={label}
              href={href}
              className="flex items-center gap-3 group"
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors"
                style={{ background: `${color}10`, border: `1px solid ${color}20` }}
              >
                <Icon size={14} strokeWidth={1.5} style={{ color }} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-white/60 group-hover:text-white/90 transition-colors">
                  {label}
                </p>
                <p
                  className="text-[11px] truncate"
                  style={{ color: 'rgba(255,255,255,0.35)' }}
                >
                  {value}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Services */}
        <div
          className="rounded-[2rem] p-5 flex flex-col gap-3"
          style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <h2
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: 'rgba(255,255,255,0.3)' }}
          >
            Posso ajudar com
          </h2>
          <ul className="flex flex-col gap-2">
            {SERVICES.map((s) => (
              <li key={s} className="flex items-center gap-2 text-xs" style={{ color: 'rgba(255,255,255,0.55)' }}>
                <span
                  className="w-1 h-1 rounded-full shrink-0"
                  style={{ background: '#adff2f' }}
                />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right — Form */}
      <div
        className="flex-1 min-w-0 rounded-[2rem] p-5"
        style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        {formState === 'sent' ? (
          <div className="h-full flex flex-col items-center justify-center gap-4 text-center py-12">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{ background: 'rgba(173,255,47,0.1)', border: '1px solid rgba(173,255,47,0.2)' }}
            >
              <CheckCircle size={32} strokeWidth={1.5} style={{ color: '#adff2f' }} />
            </div>
            <div>
              <h2 className="text-white font-bold text-lg">Mensagem enviada!</h2>
              <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.5)' }}>
                Obrigado pelo contato. Responderei em breve!
              </p>
            </div>
            <button
              onClick={() => { setFormState('idle'); setForm({ name: '', email: '', subject: '', message: '' }) }}
              className="text-sm px-4 py-2 rounded-full transition-colors"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: 'rgba(255,255,255,0.6)',
              }}
            >
              Enviar outra mensagem
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 h-full">
            <div>
              <h2 className="text-white font-bold text-base">Envie uma mensagem</h2>
              <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>
                Respondo em até 24 horas úteis
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  Nome
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Seu nome"
                  className="w-full px-3 py-2.5 rounded-full text-sm placeholder-white/20 transition-all"
                  style={inputStyle}
                  onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                  onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  E-mail
                </label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="seu@email.com"
                  className="w-full px-3 py-2.5 rounded-full text-sm placeholder-white/20 transition-all"
                  style={inputStyle}
                  onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                  onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.5)' }}>
                Assunto
              </label>
              <select
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                className="w-full px-3 py-2.5 rounded-full text-sm transition-all cursor-pointer"
                style={{ ...inputStyle, color: form.subject ? '#fff' : 'rgba(255,255,255,0.2)' }}
              >
                <option value="" disabled className="bg-[#161616] text-gray-400">Selecione um assunto</option>
                <option value="projeto" className="bg-[#161616] text-white">Novo projeto</option>
                <option value="freelance" className="bg-[#161616] text-white">Trabalho freelance</option>
                <option value="consultoria" className="bg-[#161616] text-white">Consultoria</option>
                <option value="parceria" className="bg-[#161616] text-white">Parceria</option>
                <option value="outro" className="bg-[#161616] text-white">Outro</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5 flex-1">
              <label className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.5)' }}>
                Mensagem
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                placeholder="Descreva seu projeto ou dúvida..."
                rows={6}
                className="w-full px-4 py-3 rounded-2xl text-sm placeholder-white/20 resize-none transition-all flex-1"
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
              />
            </div>

            <button
              type="submit"
              disabled={formState === 'sending'}
              className="flex items-center justify-center gap-2 py-3 rounded-full text-sm font-semibold transition-all duration-200 mt-auto"
              style={{
                background: formState === 'sending' ? 'rgba(173,255,47,0.15)' : '#adff2f',
                color: formState === 'sending' ? '#adff2f' : '#0a0a0a',
                border: '1px solid rgba(173,255,47,0.3)',
              }}
            >
              {formState === 'sending' ? (
                <>
                  <span
                    className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin"
                  />
                  Enviando...
                </>
              ) : (
                <>
                  <Send size={15} strokeWidth={2} />
                  Enviar Mensagem
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
    </PageTransition>
  )
}
