import { useState } from 'react'
import { ExternalLink, Github } from 'lucide-react'
import { PageTransition } from '../components/PageTransition'

type Category = 'Todos' | 'Web' | 'API' | 'Mobile' | 'Design'

interface Project {
  id: number
  title: string
  tech: string
  description: string
  category: Category[]
  gradient: string
  accentColor: string
  glowColor: string
  status: 'Concluído' | 'Em andamento' | 'Planejado'
  year: number
  demoUrl?: string
  imageUrl?: string
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Connect Valley',
    tech: 'HTML + CSS + Javascript + GSAP + Framer Motion',
    description: 'Plataforma oficial do Connect Valley, um ecossistema de inovação e tecnologia.',
    category: ['Web'],
    gradient: 'linear-gradient(135deg, #001a1a 0%, #000f0f 100%)',
    accentColor: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.15)',
    status: 'Concluído',
    year: 2024,
    demoUrl: 'https://connectvaley.com.br/',
    imageUrl: '/connectvaley.jpg'
  },
  {
    id: 2,
    title: 'Connect Valley App',
    tech: 'React + Next.js + Supabase + Typescript',
    description: 'Aplicação Web desenvolvida para facilitar a gestão do Connect Valley.',
    category: ['Web'],
    gradient: 'linear-gradient(135deg, #0d0018 0%, #06000f 100%)',
    accentColor: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.15)',
    status: 'Em andamento',
    year: 2025,
    demoUrl: 'https://connect-valley-app.vercel.app/',
    imageUrl: '/connectvalleyapp.jpg'
  },
  {
    id: 3,
    title: 'Connect Academy',
    tech: 'React + Next.js + Tailwind',
    description: 'Plataforma de captação de interessados nas turmas do Connect Academy com foco em conversão.',
    category: ['Web'],
    gradient: 'linear-gradient(135deg, #001a0a 0%, #000f05 100%)',
    accentColor: '#22c55e',
    glowColor: 'rgba(34, 197, 94, 0.15)',
    status: 'Concluído',
    year: 2025,
    demoUrl: 'https://connect-academy2026.vercel.app'
  },
  {
    id: 4,
    title: 'RF Group',
    tech: 'React + TypeScript',
    description: 'Site corporativo e portal oficial do RF Group focado em escalabilidade.',
    category: ['Web'],
    gradient: 'linear-gradient(135deg, #1a0800 0%, #0f0500 100%)',
    accentColor: '#ffffffff',
    glowColor: 'rgba(255, 255, 255, 0.18)',
    status: 'Concluído',
    year: 2025,
    demoUrl: 'https://rfgroup.vercel.app/',
    imageUrl: '/rfgroup.jpg'
  }
]

const STATUS_STYLE: Record<string, { bg: string; color: string }> = {
  'Concluído': { bg: 'rgba(16,185,129,0.12)', color: '#34d399' },
  'Em andamento': { bg: 'rgba(251,191,36,0.12)', color: '#fbbf24' },
  'Planejado': { bg: 'rgba(148,163,184,0.10)', color: '#94a3b8' },
}

const CATEGORIES: Category[] = ['Todos', 'Web', 'API', 'Mobile', 'Design']

function ProjectCard({ project }: { project: Project }) {
  const statusStyle = STATUS_STYLE[project.status]

  return (
    <div
      className="group relative rounded-xl overflow-hidden flex flex-col"
      style={{
        background: project.gradient,
        border: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {/* Image area */}
      <div className="relative" style={{ aspectRatio: '16/9' }}>
        {project.imageUrl && (
          <img 
            src={project.imageUrl} 
            alt={project.title} 
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
          />
        )}
        <div
          className="absolute inset-0 transition-opacity duration-500 opacity-60 group-hover:opacity-100"
          style={{
            background: `radial-gradient(ellipse 60% 60% at 30% 30%, ${project.glowColor} 0%, transparent 70%)`,
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px',
          }}
        />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span
            className="text-[10px] font-medium px-2 py-0.5 rounded-full"
            style={{
              background: statusStyle.bg,
              color: statusStyle.color,
              border: `1px solid ${statusStyle.color}30`,
            }}
          >
            {project.status}
          </span>
          <span className="text-[10px] font-mono" style={{ color: 'rgba(255,255,255,0.3)' }}>
            {project.year}
          </span>
        </div>
        <div
          className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full opacity-60 group-hover:opacity-100 transition-opacity"
          style={{ background: project.accentColor }}
        />
      </div>

      {/* Info area */}
      <div
        className="p-4 flex flex-col gap-2 flex-1"
        style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div>
          <h3 className="text-white font-semibold text-sm">{project.title}</h3>
          <p
            className="text-[11px] mt-0.5 font-medium"
            style={{ color: project.accentColor }}
          >
            {project.tech}
          </p>
        </div>
        <p className="text-xs leading-relaxed flex-1" style={{ color: 'rgba(255,255,255,0.45)' }}>
          {project.description}
        </p>
        <div className="flex items-center gap-3 pt-1">
          <button
            onClick={() => project.demoUrl && window.open(project.demoUrl, '_blank')}
            className="flex items-center gap-1.5 text-xs transition-colors"
            style={{ color: 'rgba(255,255,255,0.5)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
          >
            <ExternalLink size={12} strokeWidth={1.5} />
            Demo
          </button>
          <button
            className="flex items-center gap-1.5 text-xs transition-colors"
            style={{ color: 'rgba(255,255,255,0.5)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
          >
            <Github size={12} strokeWidth={1.5} />
            Código
          </button>
        </div>
      </div>
    </div>
  )
}

export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('Todos')

  const filtered =
    activeCategory === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category.includes(activeCategory))

  return (
    <PageTransition>
    <div className="p-3 flex flex-col gap-4">
      {/* Header */}
      <div
        className="rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div>
          <h1 className="text-white font-bold text-lg">Projetos</h1>
          <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>
            {filtered.length} projeto{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Filter tabs */}
        <div
          className="flex items-center gap-1 p-1 rounded-xl"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="text-xs px-3 py-1.5 rounded-lg transition-all duration-150"
              style={{
                background: activeCategory === cat ? 'rgba(173,255,47,0.12)' : 'transparent',
                color: activeCategory === cat ? '#adff2f' : 'rgba(255,255,255,0.45)',
                border: activeCategory === cat ? '1px solid rgba(173,255,47,0.25)' : '1px solid transparent',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
    </PageTransition>
  )
}
