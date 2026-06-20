import { Metadata } from 'next';
import { personalInfo } from '@/lib/data';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Ponte en contacto conmigo',
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <h1 className="text-5xl font-black text-black">
            ¡Hablemos! <span className="text-4xl">🚀</span>
          </h1>
          <div className="h-1 flex-grow bg-black mt-2"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="bg-[#FFDE59] border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mb-8">
              <h2 className="text-3xl font-black text-black mb-4">Contáctame</h2>
              <p className="text-black font-medium text-lg mb-6">
                Si tienes alguna pregunta, idea de proyecto, o simplemente quieres saludar, no dudes en escribirme. ¡Te responderé lo antes posible!
              </p>
              
              <div className="space-y-4">
                <a 
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-4 text-xl font-bold hover:underline"
                >
                  <FaEnvelope className="text-3xl" />
                  {personalInfo.email}
                </a>
                <a 
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-xl font-bold hover:underline"
                >
                  <FaGithub className="text-3xl" />
                  Perfil de GitHub
                </a>
                <a 
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-xl font-bold hover:underline"
                >
                  <FaLinkedin className="text-3xl" />
                  Perfil de LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div>
            <form className="bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-6">
              <h2 className="text-2xl font-black text-black mb-2">Envía un Mensaje</h2>
              
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="font-bold text-black text-lg">Nombre</label>
                <input 
                  type="text" 
                  id="name" 
                  placeholder="Juan Pérez"
                  className="border-4 border-black p-3 font-medium outline-none focus:bg-[#f4f4f0] transition-colors"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="font-bold text-black text-lg">Correo</label>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="juan@ejemplo.com"
                  className="border-4 border-black p-3 font-medium outline-none focus:bg-[#f4f4f0] transition-colors"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-bold text-black text-lg">Mensaje</label>
                <textarea 
                  id="message" 
                  rows={4}
                  placeholder="Escribe tu mensaje aquí..."
                  className="border-4 border-black p-3 font-medium outline-none focus:bg-[#f4f4f0] transition-colors resize-y"
                  required
                ></textarea>
              </div>

              <button 
                type="submit"
                className="bg-[#94C9E9] text-black font-black text-xl border-4 border-black py-4 mt-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:translate-x-1 hover:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all duration-200"
              >
                Enviar Mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
