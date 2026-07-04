import React from 'react'

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-900/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-black tracking-wider text-slate-100">
            ISAAC<span className="text-cyan-400">.DEV</span>
          </span>
        </div>
        
        {/* Enlaces de Navegación */}
        <div className="flex items-center gap-6">
          <a 
            href="#sobre-mi" 
            className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-cyan-400 transition-colors"
          >
            Sobre Mí
          </a>
          <a 
            href="#proyectos" 
            className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-cyan-400 transition-colors"
          >
            Proyectos
          </a>

            <a href="#contacto" className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-cyan-400 transition-colors">
            Contacto
            </a>

        </div>

      </div>
    </nav>
  )
}