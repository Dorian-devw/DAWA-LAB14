import { Metadata } from 'next';
import Image from 'next/image';
import { personalInfo } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Sobre mí',
  description: `Conoce más sobre ${personalInfo.name}, ${personalInfo.title}`,
};

export default function AboutPage() {
  const skills = [
    'JavaScript/TypeScript',
    'React & Next.js',
    'Node.js & Express',
    'PostgreSQL & MongoDB',
    'Tailwind CSS',
    'Git & GitHub',
    'Docker',
    'AWS',
  ];

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <h1 className="text-5xl font-black text-black">
            Sobre mí <span className="text-4xl">👋</span>
          </h1>
          <div className="h-1 flex-grow bg-black mt-2"></div>
        </div>

        <div className="grid md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-5">
            <div className="relative w-full aspect-square border-4 border-black bg-white shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
              <Image
                src={personalInfo.avatar}
                alt={personalInfo.name}
                fill
                className="object-cover"
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col justify-center">
            <div className="bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <h2 className="text-3xl font-black text-black mb-6">
                ¡Hola! Soy <span className="bg-[#94C9E9] px-2">{personalInfo.name}</span>
              </h2>
              <div className="prose text-black font-medium space-y-4 text-lg">
                <p>
                  Soy un desarrollador full stack apasionado por crear experiencias web excepcionales. Especializado en construir aplicaciones escalables usando las herramientas más modernas del mercado.
                </p>
                <p>
                  Mi enfoque principal es escribir código limpio, mantenible y eficiente, siempre buscando las mejores prácticas y las últimas tecnologías para entregar productos de alta calidad.
                </p>
                <p>
                  Cuando no estoy programando, me gusta contribuir a proyectos de código abierto, escribir artículos técnicos y aprender nuevas tecnologías.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <section className="mb-12">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-1 w-12 bg-black mt-1"></div>
            <h2 className="text-3xl font-black text-black">
              Habilidades Técnicas
            </h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {skills.map((skill, index) => {
              const bgColors = ['bg-[#FFDE59]', 'bg-[#94C9E9]', 'bg-[#FF90E8]', 'bg-white'];
              const randomBg = bgColors[index % bgColors.length];
              
              return (
                <div
                  key={skill}
                  className={`${randomBg} border-4 border-black p-4 text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:translate-x-1 hover:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all duration-200`}
                >
                  <p className="font-bold text-black">{skill}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}