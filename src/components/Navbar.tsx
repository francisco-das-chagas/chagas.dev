import { NavLink, useNavigate } from 'react-router-dom'
import { Home, Eye, Code2, MoreVertical } from 'lucide-react'
import { Logo } from './Logo'

const NAV_LINKS = [
  { label: 'Sobre', to: '/sobre' },
  { label: 'Projetos', to: '/projetos' },
  { label: 'Contato', to: '/contato' },
]

export function Navbar() {
  const navigate = useNavigate()

  return (
    <div
      className="flex items-center justify-between px-5 py-3"
      style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Left: Home + Logo + Nav links */}
      <div className="flex items-center gap-5">
        <button
          onClick={() => navigate('/')}
          className="text-white/40 hover:text-white/80 transition-colors"
          title="Voltar à Landing Page"
          aria-label="Início"
        >
          <Home size={17} strokeWidth={1.5} />
        </button>

        <button onClick={() => navigate('/app')} className="hidden sm:block">
          <Logo size="sm" showIcon={false} />
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                [
                  'text-sm px-3 py-1.5 rounded-lg transition-colors',
                  isActive
                    ? 'text-white bg-white/[0.07]'
                    : 'text-white/50 hover:text-white/80 hover:bg-white/[0.04]',
                ].join(' ')
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Right: Action icons */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => window.open('https://connectvaley.com.br/', '_blank')}
          className="relative flex items-center justify-center w-8 h-8 rounded-lg transition-colors hover:bg-white/[0.06]"
          style={{ background: 'rgba(255,255,255,0.05)' }}
          title="Ver Projeto Principal"
          aria-label="Visualizar"
        >
          <Eye size={15} className="text-white/70" strokeWidth={1.5} />
          <span
            className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full"
            style={{ background: '#adff2f' }}
          />
        </button>
        <button
          onClick={() => window.open('https://github.com/francisco-das-chagas', '_blank')}
          className="flex items-center justify-center w-8 h-8 rounded-lg transition-colors hover:bg-white/[0.06]"
          style={{ background: 'rgba(255,255,255,0.05)' }}
          title="Ver no GitHub"
          aria-label="Código"
        >
          <Code2 size={15} className="text-white/70" strokeWidth={1.5} />
        </button>
        <button
          onClick={() => navigate('/contato')}
          className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-white/[0.06] transition-colors"
          title="Entrar em Contato"
          aria-label="Mais opções"
        >
          <MoreVertical size={15} className="text-white/40" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  )
}
