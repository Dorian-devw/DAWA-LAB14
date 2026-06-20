import { personalInfo } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-white border-t-4 border-black py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-black font-bold text-lg">
            &copy; {new Date().getFullYear()} {personalInfo.name}.
          </p>
          <div className="flex gap-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black font-bold border-2 border-transparent hover:border-black hover:bg-[#FFDE59] px-3 py-1 transition-all duration-200"
              aria-label="GitHub"
            >
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black font-bold border-2 border-transparent hover:border-black hover:bg-[#94C9E9] px-3 py-1 transition-all duration-200"
              aria-label="LinkedIn"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-black font-bold border-2 border-transparent hover:border-black hover:bg-[#FF90E8] px-3 py-1 transition-all duration-200"
              aria-label="Email"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}