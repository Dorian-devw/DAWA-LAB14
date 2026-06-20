import Link from 'next/link';
import { personalInfo } from '@/lib/data';

export default function Header() {
  return (
    <header className="bg-white border-b-4 border-black sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link 
            href="/" 
            className="text-2xl font-bold text-black border-2 border-transparent hover:border-black hover:bg-[#FFDE59] px-2 py-1 transition-all duration-200"
          >
            ✦ {personalInfo.name}
          </Link>
          <ul className="flex gap-4 font-bold">
            <li>
              <Link
                href="/about"
                className="text-black border-2 border-transparent hover:border-black hover:bg-[#94C9E9] px-3 py-2 transition-all duration-200"
              >
                Sobre mí
              </Link>
            </li>
            <li>
              <Link
                href="/projects"
                className="text-black border-2 border-transparent hover:border-black hover:bg-[#FFDE59] px-3 py-2 transition-all duration-200"
              >
                Portafolio
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="text-black border-2 border-transparent hover:border-black hover:bg-[#FF90E8] px-3 py-2 transition-all duration-200"
              >
                Contrátame
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}