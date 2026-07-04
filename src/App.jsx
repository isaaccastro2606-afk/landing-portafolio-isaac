import React from 'react'
import { Navbar } from './componentes/Navbar'
import { Hero } from './componentes/Hero'
import { AboutMe } from './componentes/AboutMe'
import { PortfolioProjects } from './componentes/PortfolioProjects'
import { Contact } from './componentes/Contact' // <-- NUEVO

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white antialiased selection:bg-cyan-500/20 selection:text-cyan-300">
      <Navbar />
      <main>
        <Hero />
        <AboutMe />
        <PortfolioProjects />
        <Contact /> {/* <-- NUEVO */}
      </main>
      <footer className="py-8 bg-slate-950 text-center border-t border-slate-900/40">
        <p className="text-[11px] font-semibold text-slate-600 uppercase tracking-widest">
          © {new Date().getFullYear()} Isaac Castro. Todos los derechos reservados.
        </p>
      </footer>
    </div>
  )
}

export default App