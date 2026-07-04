import React from 'react'

export function PortfolioProjects() {
  const projects = [
    {
      title: "IRONZONE Gym - Landing Page Premium",
      description: "Página de aterrizaje de alta conversión para el nicho fitness. Desarrollada con un enfoque Mobile-First, optimización de rendimiento y un mini-dashboard interactivo de rutinas.",
      tags: ["React", "Tailwind CSS", "Vite", "Despliegue Vercel"],
      liveLink: "https://landing-ironzone.vercel.app/",
      codeLink: "https://github.com/isaaccastro2606-afk/landing-ironzone"
    },
    {
      title: "Nexus - Sistema de Transporte Inteligente",
      description: "Aplicación web orientada a la gestión y optimización de rutas de transporte público en tiempo real. Interfaz limpia, reactiva y conectada a arquitecturas de datos eficientes.",
      tags: ["React", "Python", "SQL", "Tailwind CSS", "Real-time"],
      liveLink: "https://proyecto-final-nexus.vercel.app/",
      codeLink: "https://github.com/isaaccastro2606-afk/Proyecto-Final-Nexus"
    }
  ]

  return (
    <section id="proyectos" className="py-24 bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado de la sección */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400">Mi Trabajo</h2>
          <p className="mt-2 text-3xl sm:text-4xl font-black tracking-tight text-slate-100">
            PROYECTOS DESTACADOS
          </p>
        </div>

        {/* Rejilla de Tarjetas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="bg-slate-900/60 border border-slate-800/80 p-6 sm:p-8 rounded-2xl flex flex-col justify-between hover:border-cyan-500/40 hover:shadow-[0_0_30px_rgba(34,211,238,0.05)] transition-all duration-300 group"
            >
              <div>
                {/* Etiquetas de tecnologías */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase bg-slate-800/40 border border-slate-700/50 rounded text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>
                
                {/* Título del proyecto */}
                <h3 className="text-xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                
                {/* Descripción */}
                <p className="mt-3 text-sm text-slate-400 leading-relaxed font-normal">
                  {project.description}
                </p>
              </div>

              {/* Botones de acción */}
              <div className="mt-8 pt-4 border-t border-slate-800/60 flex items-center gap-4">
                {project.liveLink !== "#" && (
                  <a 
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 px-4 py-2 rounded-lg shadow-sm transition-colors text-center"
                  >
                    Ver en Vivo ↗
                  </a>
                )}
                
                <a 
                  href={project.codeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg border border-slate-700 transition-colors text-center"
                >
                  Código Fuente
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}