import React from 'react'

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-slate-950 overflow-hidden pt-16">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        
        {/* Contenedor de la Foto de Perfil */}
        <div className="flex justify-center mb-6">
          <div className="w-32 h-32 rounded-full border-2 border-cyan-400/50 p-1 shadow-lg shadow-cyan-500/20">
            {/* Si no has puesto la foto en la carpeta public, saldrá un círculo gris temporal */}
            <img 
              src="/perfil.jpg" 
              alt="Isaac Castro" 
              className="w-full h-full object-cover rounded-full bg-slate-800"
              onError={(e) => {e.target.src = 'https://ui-avatars.com/api/?name=Isaac+Castro&background=0D1117&color=22d3ee&size=150'}}
            />
          </div>
        </div>

        <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold text-cyan-400 bg-cyan-950/40 border border-cyan-900/50 rounded-full">
          <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
          Disponible para proyectos y contrataciones
        </span>
        
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-100 uppercase leading-none">
          Desarrollo Web <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            Full Stack
          </span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-400 font-normal leading-relaxed">
          Ingeniero de Sistemas en formación y Desarrollador Full Stack. Construyo aplicaciones web completas, desde interfaces dinámicas e intuitivas hasta arquitecturas backend robustas y bases de datos eficientes.
        </p>
        
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#contacto" className="w-full sm:w-auto px-6 py-3 text-sm font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-xl transition-all shadow-lg shadow-cyan-500/10 text-center">
            Contactar ahora
          </a>
          <a href="#proyectos" className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-slate-300 bg-slate-900 hover:bg-slate-800 rounded-xl border border-slate-800 transition-all text-center">
            Ver Portafolio
          </a>
        </div>
      </div>
    </section>
  )
}