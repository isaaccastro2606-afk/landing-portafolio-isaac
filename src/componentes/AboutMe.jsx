import React from 'react'

export function AboutMe() {
  const skills = [
    { category: "Frontend", items: ["React", "JavaScript (ES6+)", "HTML5 / CSS3", "Tailwind CSS"] },
    { category: "Backend", items: ["Python", "Node.js", "APIs RESTful"] },
    { category: "Bases de Datos", items: ["SQL", "MySQL / PostgreSQL", "Estructuras de Datos"] },
    { category: "Herramientas", items: ["Git", "GitHub", "Vite", "Vercel"] }
  ]

  return (
    <section id="sobre-mi" className="py-24 bg-slate-950 border-t border-slate-900/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        
        <div className="space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Presentación</span>
          <h2 className="text-3xl font-black text-slate-100 tracking-tight uppercase">Isaac Castro</h2>
          <p className="text-sm font-semibold text-slate-400">Desarrollador Full Stack & Estudiante de Ing. de Sistemas</p>
          
          <div className="space-y-3 pt-2">
            <p className="text-sm text-slate-400 leading-relaxed">
              No solo construyo páginas web, diseño plataformas completas. Al dominar tanto el Frontend como el Backend, puedo tomar una idea desde cero, crear la base de datos, programar la lógica del servidor y conectarla a una interfaz visualmente increíble.
            </p>
            <p className="text-sm text-slate-400 leading-relaxed">
              Combinando mi formación en Ingeniería de Sistemas con herramientas modernas como React, Python y SQL, aseguro que cada proyecto sea escalable, seguro y ofrezca la mejor experiencia de usuario.
            </p>
          </div>
        </div>

        <div className="bg-slate-900/40 border border-slate-800/80 p-6 sm:p-8 rounded-2xl space-y-6 shadow-sm">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-widest border-b border-slate-800/60 pb-3">Especialización Técnica</h3>
          {skills.map((skillGroup, index) => (
            <div key={index} className="space-y-2.5">
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{skillGroup.category}</p>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((item, idx) => (
                  <span key={idx} className="px-3 py-1.5 text-xs font-semibold bg-slate-950 border border-slate-800/80 text-cyan-400 rounded-lg shadow-inner">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}