import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'

const BG = `
  radial-gradient(ellipse 45% 75% at -5% 50%, rgba(0, 150, 60, 0.22) 0%, transparent 65%),
  radial-gradient(ellipse 40% 65% at 105% 50%, rgba(130, 255, 0, 0.12) 0%, transparent 65%),
  radial-gradient(ellipse 60% 40% at 50% 100%, rgba(0, 80, 30, 0.15) 0%, transparent 60%),
  #070d09
`

export function Layout() {
  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 md:p-8"
      style={{ background: BG }}
    >
      <div className="w-full max-w-[1060px]">
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: '#111111',
            border: '1px solid rgba(255,255,255,0.07)',
            boxShadow: '0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)',
          }}
        >
          <Navbar />
          <Outlet />
        </div>

        <p
          className="text-center text-xs mt-4"
          style={{ color: 'rgba(255,255,255,0.2)' }}
        >
          © {new Date().getFullYear()} Chagas.dev — Todos os direitos reservados
        </p>
      </div>
    </div>
  )
}
