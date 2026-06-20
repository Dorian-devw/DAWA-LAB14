import Image from 'next/image';
import Link from 'next/link';
import { projects, personalInfo } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      {/* Hero Section */}
      <section className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 mb-24">
        <div className="w-full md:w-1/2 flex flex-col items-start text-left">
          <div className="bg-[#FF90E8] border-4 border-black px-4 py-2 mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rotate-[-2deg]">
            <span className="font-bold text-xl">✌️ ¡Hola!</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-black leading-[1.1] mb-6">
            Construyo aplicaciones web <span className="bg-[#FFDE59] px-2 border-2 border-black">increíbles</span>.
          </h1>
          
          <p className="text-xl md:text-2xl font-bold text-black mb-8 max-w-lg">
            {personalInfo.description}
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="bg-[#94C9E9] text-black font-bold text-lg px-8 py-4 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:translate-x-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-200"
            >
              Ver Portafolio
            </Link>
            <Link
              href="/contact"
              className="bg-white text-black font-bold text-lg px-8 py-4 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:translate-x-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 flex items-center gap-2"
            >
              Contrátame
            </Link>
          </div>
        </div>

        <div className="w-full md:w-1/2 flex justify-center relative">
          <div className="relative w-64 h-64 md:w-80 md:h-80 border-4 border-black bg-white shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] z-10 overflow-hidden">
            <Image
              src={personalInfo.avatar}
              alt={personalInfo.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 256px, 320px"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute top-[-20px] right-[10%] text-4xl rotate-12 z-20">✨</div>
          <div className="absolute bottom-[-20px] left-[10%] text-4xl -rotate-12 z-20">🚀</div>
        </div>
      </section>

      {/* Featured Projects */}
      <section>
        <div className="flex items-center gap-4 mb-10">
          <h2 className="text-4xl md:text-5xl font-black text-black">
            Mi Portafolio <span className="text-3xl">🎯</span>
          </h2>
          <div className="h-1 flex-grow bg-black mt-2"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        
        <div className="mt-12 flex justify-center">
          <Link
            href="/projects"
            className="bg-white text-black font-bold text-lg px-8 py-4 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:translate-x-1 hover:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all duration-200"
          >
            Ver Todos los Proyectos &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}