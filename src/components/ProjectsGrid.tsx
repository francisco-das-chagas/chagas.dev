import { ExternalLink, Github } from 'lucide-react'

interface Project {
  id: number
  title: string
  tech: string
  description: string
  gradient: string
  accentColor: string
  glowColor: string
  demoUrl?: string
  imageUrl?: string
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Connect Valley',
    tech: 'React + Node',
    description: 'Plataforma oficial do Connect Valley, um ecossistema de inovação e tecnologia.',
    gradient: 'linear-gradient(135deg, #001a1a 0%, #000f0f 100%)',
    accentColor: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.15)',
    demoUrl: 'https://connectvaley.com.br/',
    imageUrl: '/connectvaley.jpg'
  },
  {
    id: 2,
    title: 'Connect Valley App',
    tech: 'React Native + Next.js',
    description: 'Aplicação Web desenvolvida para facilitar a gestão do Connect Valley.',
    gradient: 'linear-gradient(135deg, #0d0018 0%, #06000f 100%)',
    accentColor: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.15)',
    demoUrl: 'https://connect-valley-app.vercel.app/',
    imageUrl: '/connectvalleyapp.jpg'
  },
  {
    id: 3,
    title: 'Connect Academy',
    tech: 'React + Next.js + Tailwind',
    description: 'Plataforma de captação de interessados nas turmas do Connect Academy.',
    gradient: 'linear-gradient(135deg, #001a0a 0%, #000f05 100%)',
    accentColor: '#22c55e',
    glowColor: 'rgba(34, 197, 94, 0.15)',
    demoUrl: 'https://connect-academy2026.vercel.app',
    imageUrl: '/connectacademy.jpg'
  },
  {
    id: 4,
    title: 'RF Group',
    tech: 'React + TypeScript',
    description: 'Site corporativo e portal oficial do RF Group focado em escalabilidade.',
    gradient: 'linear-gradient(135deg, #1a0800 0%, #0f0500 100%)',
    accentColor: '#f97316',
    glowColor: 'rgba(249, 115, 22, 0.18)',
    demoUrl: 'https://rfgroup.vercel.app/',
    imageUrl: '/rfgroup.jpg'
  }
]

function ProjectCard({ project }: { project: Project }) {
  return (
    <div
      className="group relative rounded-xl overflow-hidden cursor-pointer"
      style={{
        background: project.gradient,
        border: '1px solid rgba(255,255,255,0.06)',
        aspectRatio: '4/3',
      }}
    >
      {/* Background Image */}
      {project.imageUrl && (
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500"
        />
      )}

      {/* Glow blob */}
      <div
        className="absolute inset-0 transition-opacity duration-500 opacity-60 group-hover:opacity-100"
        style={{
          background: `radial-gradient(ellipse 60% 60% at 30% 30%, ${project.glowColor} 0%, transparent 70%)`,
        }}
      />

      {/* Grid/texture pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px',
        }}
      />

      {/* Project number — always visible */}
      <div className="absolute top-3 right-3">
        <span
          className="text-xs font-mono"
          style={{ color: `${project.accentColor}60` }}
        >
          0{project.id}
        </span>
      </div>

      {/* Accent dot */}
      <div
        className="absolute top-3 left-3 w-1.5 h-1.5 rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: project.accentColor }}
      />

      {/* Hover overlay content */}
      <div
        className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-all duration-300"
        style={{
          background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
        }}
      >
        <div>
          <span
            className="text-[10px] font-medium px-2 py-0.5 rounded-full inline-block mb-2"
            style={{
              background: `${project.accentColor}20`,
              color: project.accentColor,
              border: `1px solid ${project.accentColor}30`,
            }}
          >
            {project.tech}
          </span>
          <h3 className="text-white font-semibold text-sm leading-tight mb-1">
            {project.title}
          </h3>
          <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
            {project.description}
          </p>
          <div className="flex items-center gap-3 mt-3">
            <button
              onClick={() => project.demoUrl && window.open(project.demoUrl, '_blank')}
              className="flex items-center gap-1 text-[11px] transition-colors"
              style={{ color: 'rgba(255,255,255,0.6)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
            >
              <ExternalLink size={11} strokeWidth={1.5} />
              Demo
            </button>
            <button
              className="flex items-center gap-1 text-[11px] transition-colors"
              style={{ color: 'rgba(255,255,255,0.6)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
            >
              <Github size={11} strokeWidth={1.5} />
              Código
            </button>
          </div>
        </div>
      </div>

      {/* Bottom accent line on hover */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `linear-gradient(to right, transparent, ${project.accentColor}80, transparent)`,
        }}
      />
    </div>
  )
}

export function ProjectsGrid() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {PROJECTS.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  )
}
