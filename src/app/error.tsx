'use client'; // Error components must be Client Components

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[70vh]">
      <div className="bg-[#FFDE59] border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] text-center max-w-2xl -rotate-1">
        <h1 className="text-6xl font-black text-black mb-6">Houston, tenemos un problema 🚀💥</h1>
        <div className="bg-white border-4 border-black p-4 mb-8 rotate-1 text-left">
          <p className="text-lg font-bold text-red-600 mb-2">Detalles del Error:</p>
          <p className="text-md font-medium text-black font-mono break-words">
            {error.message || 'Ha ocurrido un error inesperado.'}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => reset()}
            className="inline-block bg-[#94C9E9] text-black font-black text-lg border-4 border-black px-6 py-3 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:translate-x-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-200"
          >
            Intentar de Nuevo
          </button>
          <Link
            href="/"
            className="inline-block bg-white text-black font-black text-lg border-4 border-black px-6 py-3 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:translate-x-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-200"
          >
            Ir al Inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
