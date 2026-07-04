import React from 'react'

export function Contact() {
  return (
    <section id="contacto" className="py-24 bg-slate-900/20 border-t border-slate-900/60">
      <div className="max-w-3xl mx-auto px-4 text-center space-y-8">
        
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Contacto</span>
          <h2 className="text-3xl font-black text-slate-100 uppercase tracking-tight">¿Trabajamos juntos?</h2>
          <p className="text-sm text-slate-400">
            Actualmente estoy disponible para nuevos proyectos y oportunidades laborales. Escríbeme y hablemos de tecnología.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          {/* WhatsApp Directo */}
          <a 
            href="https://wa.me/584128001207?text=Hola%20Isaac,%20he%20visto%20tu%20portafolio%20y%20me%20gustaría%20hablar%20contigo!" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3 flex items-center justify-center gap-2 text-sm font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-xl transition-all"
          >
            Escríbeme al WhatsApp
          </a>

          {/* Correo Electrónico Directo */}
          <a 
            href="mailto:isaaccastro2606@gmail.com" 
            className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-slate-300 bg-slate-900 hover:bg-slate-800 rounded-xl border border-slate-800 transition-all text-center"
          >
            Enviar Correo
          </a>

          {/* LinkedIn Profesional */}
          <a 
            href="https://www.linkedin.com/in/isaac-castro-b9a8a1212" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-slate-300 bg-slate-900 hover:bg-slate-800 rounded-xl border border-slate-800 transition-all text-center"
          >
            LinkedIn
          </a>
        </div>
        
      </div>
    </section>
  )
}