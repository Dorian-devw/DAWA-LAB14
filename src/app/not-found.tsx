import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[70vh]">
      <div className="bg-[#FF90E8] border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] text-center max-w-2xl rotate-1">
        <h1 className="text-8xl font-black text-black mb-4 tracking-tighter">404</h1>
        <div className="bg-white border-4 border-black p-4 mb-8 -rotate-2">
          <h2 className="text-3xl font-bold text-black">
            ¡Ups! Página No Encontrada 🕵️‍♂️
          </h2>
        </div>
        <p className="text-xl font-medium text-black mb-8">
          La página que buscas podría haber sido eliminada, haber cambiado de nombre o estar temporalmente no disponible.
        </p>
        <Link
          href="/"
          className="inline-block bg-[#FFDE59] text-black font-black text-xl border-4 border-black px-8 py-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:translate-x-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-200"
        >
          &larr; Volver al Inicio
        </Link>
      </div>
    </div>
  );
}
