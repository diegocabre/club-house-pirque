"use client";

import Image from "next/image";

interface ImageData {
  src: string;
  alt: string;
  caption: string;
}

// Imágenes locales organizadas por categoría "spa"
const spaImages: ImageData[] = [
  { src: "/img/spa.jpg", alt: "Spa", caption: "Un masaje relajante en un entorno sereno" },
  { src: "/img/spa1.jpg", alt: "Spa 1", caption: "Sesiones de meditación o yoga" },
  { src: "/img/spa2.jpg", alt: "Spa 2", caption: "Velas y aceites esenciales" },
];

export default function SpaAndWellnessPage() {
  return (
    <div className="flex flex-col mx-auto px-4 pt-20 space-y-12 max-w-7xl h-auto mb-10">
      {/* Header Section */}
      <section className="text-center mt-4">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-6 mt-10">Spa & Wellness</h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed">
          Tu bienestar es nuestra prioridad. En Club House Pirque, creemos que el cuidado personal es esencial para una vida plena. Nuestro SPA & Wellness te ofrece un espacio diseñado para relajarte, desconectarte y recargar tus energías. ofrecemos terapias relajantes, masajes revitalizantes y distintas sesiones de meditación y yoga, para que puedas encontrar tu equilibrio interior.
        </p>
      </section>

      {/* Video Section */}
      <section className="relative w-full h-96 rounded-lg shadow-lg overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/video/spa1.mp4" type="video/mp4" />
          Tu navegador no soporta la reproducción de videos.
        </video>
        <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-50 p-4 text-white">
          <p className="text-sm sm:text-base lg:text-lg font-semibold text-center">
            Disfruta de nuestro Spa & Wellness en un entorno natural único.
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {spaImages.map((image, index) => (
          <div
            key={index}
            className="relative w-full h-64 rounded-lg shadow-lg overflow-hidden"
            aria-label={`Imagen del Spa: ${image.alt}`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={index === 0} // Prioriza la primera imagen
              className="object-cover"
            />
            <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-50 p-4 text-white">
              <p className="text-sm sm:text-base lg:text-lg font-semibold text-center">
                {image.caption}
              </p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}