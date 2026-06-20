import { Metadata } from 'next';
import { projects } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';

export const metadata: Metadata = {
  title: 'Portafolio',
  description: 'Explora mi colección de proyectos de desarrollo web',
  openGraph: {
    title: 'Portafolio',
    description: 'Explora mi colección de proyectos de desarrollo web',
    images: ['/og-projects.jpg'],
  },
};

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="max-w-5xl mx-auto mb-16">
        <div className="flex items-center gap-4 mb-6">
          <h1 className="text-5xl md:text-6xl font-black text-black">
            Portafolio <span className="text-4xl">💻</span>
          </h1>
          <div className="h-1 flex-grow bg-black mt-2"></div>
        </div>
        
        <div className="bg-[#FF90E8] border-4 border-black p-4 inline-block shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rotate-[-1deg]">
          <p className="text-xl font-bold text-black">
            Una colección de proyectos en los que he trabajado recientemente.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}