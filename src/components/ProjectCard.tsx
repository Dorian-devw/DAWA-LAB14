import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/types';
import { 
  FaReact, 
  FaNodeJs, 
  FaAws, 
  FaDocker, 
  FaHtml5, 
  FaCss3Alt, 
  FaJsSquare,
  FaJava,
  FaPython,
  FaDatabase
} from 'react-icons/fa';
import { 
  SiNextdotjs, 
  SiTypescript, 
  SiTailwindcss, 
  SiPostgresql, 
  SiMongodb,
  SiDart,
  SiCplusplus,
  SiPhp,
  SiDjango,
  SiSpring,
  SiKotlin,
  SiNestjs,
  SiPrisma,
  SiRedis
} from 'react-icons/si';

interface ProjectCardProps {
  project: Project;
}

function getTechIcon(tech: string) {
  const normalized = tech.toLowerCase();
  if (normalized.includes('react')) return <FaReact className="text-blue-500" />;
  if (normalized.includes('next')) return <SiNextdotjs className="text-black" />;
  if (normalized.includes('node')) return <FaNodeJs className="text-green-600" />;
  if (normalized.includes('typescript')) return <SiTypescript className="text-blue-600" />;
  if (normalized.includes('tailwind')) return <SiTailwindcss className="text-teal-500" />;
  if (normalized.includes('postgres')) return <SiPostgresql className="text-blue-400" />;
  if (normalized.includes('mongo')) return <SiMongodb className="text-green-500" />;
  if (normalized.includes('javascript') || normalized === 'js') return <FaJsSquare className="text-yellow-500" />;
  if (normalized.includes('html')) return <FaHtml5 className="text-orange-500" />;
  if (normalized.includes('css')) return <FaCss3Alt className="text-blue-500" />;
  if (normalized.includes('docker')) return <FaDocker className="text-blue-500" />;
  if (normalized.includes('aws')) return <FaAws className="text-orange-400" />;
  if (normalized.includes('java') && !normalized.includes('javascript')) return <FaJava className="text-red-500" />;
  if (normalized.includes('python')) return <FaPython className="text-blue-400" />;
  if (normalized.includes('php')) return <SiPhp className="text-indigo-500" />;
  if (normalized.includes('dart')) return <SiDart className="text-blue-400" />;
  if (normalized.includes('c++')) return <SiCplusplus className="text-blue-600" />;
  if (normalized.includes('sql') || normalized.includes('database')) return <FaDatabase className="text-gray-600" />;
  if (normalized.includes('blade')) return <SiPhp className="text-red-500" />;
  if (normalized.includes('django')) return <SiDjango className="text-green-700" />;
  if (normalized.includes('spring')) return <SiSpring className="text-green-500" />;
  if (normalized.includes('kotlin')) return <SiKotlin className="text-purple-500" />;
  if (normalized.includes('nestjs')) return <SiNestjs className="text-red-600" />;
  if (normalized.includes('prisma')) return <SiPrisma className="text-blue-900" />;
  if (normalized.includes('redis')) return <SiRedis className="text-red-500" />;
  
  // Default fallback dot
  return <span className="w-2 h-2 rounded-full bg-black inline-block"></span>;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:translate-x-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200"
    >
      <div className="relative h-56 w-full border-b-4 border-black bg-gray-100 p-2">
        <div className="relative w-full h-full border-2 border-black overflow-hidden bg-white">
          <Image
            src={project.image}
            alt={project.title}
            fill
            loading="lazy"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-black mb-3">
          {project.title}
        </h3>
        <p className="text-black font-medium mb-6 line-clamp-2">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="flex items-center gap-1.5 text-sm font-bold bg-white border-2 border-black px-2 py-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            >
              {getTechIcon(tech)}
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="flex items-center text-sm font-bold bg-[#FFDE59] border-2 border-black px-2 py-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}