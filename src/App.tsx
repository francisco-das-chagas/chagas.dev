import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { LandingPage } from './pages/LandingPage'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { ContactPage } from './pages/ContactPage'
import { FloatingIcons } from './components/FloatingIcons'

export default function App() {
  return (
    <BrowserRouter>
      <div className="bg-noise" />
      <FloatingIcons />
      <Routes>
        {/* Landing — próprio layout, tela cheia */}
        <Route path="/" element={<LandingPage />} />

        {/* App — layout com card */}
        <Route element={<Layout />}>
          <Route path="/app" element={<HomePage />} />
          <Route path="/sobre" element={<AboutPage />} />
          <Route path="/projetos" element={<ProjectsPage />} />
          <Route path="/contato" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
