/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Laptop, 
  Cpu, 
  Code, 
  Globe, 
  ShieldUser, 
  Network,
  CheckCircle,
  Bot,
  Gamepad
} from 'lucide-react';
import logo from './assets/logo.png';

export default function App() {
  return (
    <div className="antialiased font-sans">
      <nav className="fixed top-0 w-full z-50 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-10 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Laptop className="text-slate-900 text-xl" />
            <span className="font-black text-slate-400 tracking-tighter uppercase text-xs">SSCC Digital & Plurilingüe</span>
          </div>
          <div className="hidden md:flex gap-8 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
            <a href="#inicio" className="hover:text-emerald-500 transition-colors border-emerald-500 border-b pb-1 text-emerald-600">Inicio</a>
            <a href="#comp-digital" className="hover:text-emerald-500 transition-colors">Competencia Digital</a>
            <a href="#itinerario" className="hover:text-emerald-500 transition-colors">Itinerario Textual</a>
            <a href="#etwinning" className="hover:text-emerald-500 transition-colors">Dimensión Internacional</a>
          </div>
        </div>
      </nav>

      <section id="inicio" className="hero-digital pt-40 pb-20 px-10 text-center">
        <div className="max-w-5xl mx-auto relative z-10">
          <span className="inline-block py-1 px-3 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-widest mb-6">
            PIIE: Dimensión Internacional & STEAM
          </span>
          <div className="flex flex-col items-center justify-center gap-4 mb-8">
            <img src={logo} alt="Logo SSCC" className="w-24 h-24 object-contain" />
            <h1 className="text-6xl font-extrabold leading-tight tracking-tighter uppercase font-display text-slate-900 text-center">
              3 Lenguas, 1 Mochila: <br />
              <span className="text-emerald-500 italic">Hacia la Competencia Digital</span>
            </h1>
          </div>
          <p className="text-lg text-slate-500 max-w-3xl mx-auto mb-10 leading-relaxed">
            Proyecto Integrado de Innovación Educativa (2023-2026) centrado en la producción oral y escrita mediante herramientas digitales y proyectos colaborativos europeos.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-3 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-100">
              <Cpu className="text-emerald-600" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-900">IA (Pósteres 25-26)</span>
            </div>
            <div className="flex items-center gap-3 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-100">
              <Code className="text-emerald-600" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-900">Scratch (STEAM 25-26)</span>
            </div>
            <div className="flex items-center gap-3 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-100">
              <Globe className="text-emerald-600" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-900">eTwinning Dimensión Internacional</span>
            </div>
          </div>
        </div>
      </section>

      {/* Competencia Digital */}
      <section id="comp-digital" className="py-20 px-10 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-6 uppercase font-display tracking-tighter">Contribución a la <br /><span className="text-emerald-500">Competencia Digital</span></h2>
            <p className="text-slate-500 mb-8 text-sm leading-relaxed">
              Siguiendo la memoria técnica, el proyecto desarrolla la competencia digital en cuatro áreas clave del Marco de Referencia (DigComp):
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 bg-white shadow-sm border border-slate-100 rounded-2xl">
                <h4 className="font-bold text-xs uppercase mb-2 font-display text-slate-900">Alfabetización Informacional</h4>
                <p className="text-[10px] text-slate-500 italic">Búsqueda y filtrado de datos para investigaciones en lenguas extranjeras.</p>
              </div>
              <div className="p-6 bg-white shadow-sm border border-slate-100 rounded-2xl">
                <h4 className="font-bold text-xs uppercase mb-2 font-display text-slate-900">Creación de Contenido</h4>
                <p className="text-[10px] text-slate-500 italic">Producción de textos, imágenes y vídeos integrando herramientas digitales.</p>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 grid grid-cols-2 gap-6">
            <div className="steam-card p-8 rounded-3xl text-center">
              <ShieldUser className="text-emerald-500 text-3xl mb-4 mx-auto" />
              <h5 className="font-black text-xs mb-1 uppercase font-display">Seguridad Digital</h5>
              <p className="text-[10px] text-slate-400">Protección de datos y comportamiento ético (eTwinning 24-25).</p>
            </div>
            <div className="steam-card p-8 rounded-3xl text-center mt-8">
              <Network className="text-emerald-500 text-3xl mb-4 mx-auto" />
              <h5 className="font-black text-xs mb-1 uppercase font-display">Colaboración Online</h5>
              <p className="text-[10px] text-slate-400">Trabajo colaborativo en plataformas europeas.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Herramientas STEAM */}
      <section id="itinerario" className="py-20 px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-extrabold mb-3 uppercase font-display tracking-tight text-slate-900">Ecosistema de Herramientas STEAM</h3>
            <p className="text-slate-500 text-sm italic">Herramientas transversales para Lenguas y Tecnología mencionadas en la documentación.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { name: "Canva / Genially", category: "DISEÑO" },
              { name: "Scratch", category: "PROGRAMACIÓN" },
              { name: "Padlet / Lino.it", category: "COLABORACIÓN" },
              { name: "Voki / Audacity", category: "AUDIO" },
              { name: "Book Creator", category: "E-BOOKS" },
              { name: "IA Generativa", category: "IMAGEN (25-26)" },
            ].map((tool, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-100 p-6 rounded-2xl text-center hover:shadow-md transition-shadow">
                <p className="font-bold text-[10px] uppercase tracking-tighter text-slate-900 mb-2">{tool.name}</p>
                <span className="text-[9px] text-emerald-500 font-bold">{tool.category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dimensión Internacional */}
      <section id="etwinning" className="py-24 px-10 max-w-7xl mx-auto">
        <div className="bg-white rounded-[32px] p-10 lg:p-16 shadow-lg border border-slate-100">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <div className="text-emerald-500 font-extrabold text-xs uppercase tracking-widest mb-4">eTwinning Project</div>
              <h3 className="text-4xl font-black text-slate-900 mb-6 uppercase font-display tracking-tight">Dimensión <br />Internacional</h3>
              <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                Tal como indica el <strong>apartado 9 de la memoria del PIIE</strong>, los proyectos eTwinning son la vía para fomentar la conciencia europea y el uso real de las lenguas.
              </p>
              <div className="p-6 bg-slate-50 rounded-2xl border-l-4 border-emerald-500">
                <p className="text-[10px] font-bold text-slate-900 italic uppercase mb-1">Objetivo PIIE:</p>
                <p className="text-[11px] text-slate-600 leading-tight">"Fomentar la apertura del centro al exterior y la dimensión internacional de las lenguas extranjeras."</p>
              </div>
            </div>
            <div className="lg:w-2/3 space-y-8">
              <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
                <div className="flex justify-between items-start mb-6">
                  <h5 className="font-black text-slate-900 uppercase font-display">Digital Citizenship: Conscious Steps</h5>
                  <span className="text-[9px] font-bold bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full">24-25 | 3º ESO</span>
                </div>
                <p className="text-[11px] text-slate-500 mb-6 italic">Asignaturas implicadas: Inglés y Tecnología.</p>
                <ul className="text-[11px] space-y-3 text-slate-700">
                  <li className="flex items-center"><CheckCircle className="text-emerald-500 inline mr-3 w-4 h-4" /> Alfabetización mediática (Media Literacy).</li>
                  <li className="flex items-center"><CheckCircle className="text-emerald-500 inline mr-3 w-4 h-4" /> Prevención de Cyberbullying y Seguridad Online.</li>
                </ul>
              </div>
              <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
                <div className="flex justify-between items-start mb-6">
                  <h5 className="font-black text-slate-900 uppercase font-display">Nature and Culture Ecology</h5>
                  <span className="text-[9px] font-bold bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full">25-26 | 3º ESO</span>
                </div>
                <p className="text-[11px] text-slate-500 mb-6 italic">Asignaturas implicadas: Inglés y Tecnología.</p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center gap-3 text-[10px] font-bold text-slate-900">
                    <Bot className="text-emerald-500 w-5 h-5" /> Pósteres con IA
                  </div>
                  <div className="flex items-center gap-3 text-[10px] font-bold text-slate-900">
                    <Gamepad className="text-emerald-500 w-5 h-5" /> Scratch Games
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-16 px-10 text-center border-t border-slate-100">
        <div className="max-w-4xl mx-auto">
          <h4 className="text-2xl font-black italic tracking-tighter uppercase mb-8 font-display text-slate-900">#micoleSSCC</h4>
          <div className="flex justify-center gap-8 mb-10 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <span>3 Lenguas</span>
            <span className="text-emerald-500">•</span>
            <span>Itinerario Textual</span>
            <span className="text-emerald-500">•</span>
            <span>Dimensión Digital</span>
          </div>
          <div className="pt-8 border-t border-slate-100 text-[10px] font-bold text-slate-600 uppercase tracking-widest leading-relaxed">
            © Sagrados Corazones Torrelavega <br />
            Proyecto Integrado de Innovación Educativa (2023-2026)
          </div>
        </div>
      </footer>
    </div>
  );
}
