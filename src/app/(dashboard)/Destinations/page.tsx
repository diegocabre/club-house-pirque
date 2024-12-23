"use client";

import Image from "next/image";

interface ImageData {
  src: string;
  alt: string;
  caption: string;
}

// Imágenes locales organizadas por categoría
const destinationImages: ImageData[] = [
  { src: "/img/viñedos.jpg", alt: "Viñedos", caption: "Distintos Viñedos en la Región" },
  { src: "/img/templo.jpg", alt: "Templo", caption: "Paz y Tranquilidad en el Templo Bahá'í" },
  { src: "/img/ClarilloRiver.jpg", alt: "Clarillo River", caption: "Clarillo River National Reserve" },
];

export default function DestinationsPage() {
  return (
    <div className="flex flex-col mx-auto px-4 pt-20 space-y-8 max-w-7xl h-auto mb-10">
      {/* Título de la página */}
      <section className="text-center mt-4">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-6 mt-10">Destinos</h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed">
          Ubicado en el mágico entorno de Pirque, Club House Pirque te invita a explorar lo mejor que esta región tiene para ofrecer. Desde viñedos de renombre mundial hasta caminatas por senderos naturales, nuestro entorno es perfecto para quienes buscan un equilibrio entre aventura y tranquilidad.
        </p>
      </section>


      {/* Sección de imágenes */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {destinationImages.map((image, index) => (
          <div
            key={index}
            className="relative w-full h-48 sm:h-64 lg:h-72 rounded-lg shadow-lg overflow-hidden"
            aria-label={`Imagen del destino: ${image.alt}`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              priority={index === 0} // Prioriza la primera imagen
              className="object-cover"
            />
            <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-50 p-2 text-white">
              <p className="text-xs sm:text-sm lg:text-base font-semibold text-center">
                {image.caption}
              </p>
            </div>
          </div>
        ))}
      </section>
    </div>

  );
}
