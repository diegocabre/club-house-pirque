"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface ImageData {
  src: string;
  alt: string;
  caption: string;
  category: string;
}

export default function DestinationsPage() {
  const [images, setImages] = useState<ImageData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await fetch("/api/images");

        if (!response.ok) {
          throw new Error(`Error al cargar las imágenes: ${response.statusText}`);
        }

        const data = await response.json();

        // Filtrar imágenes con la categoría "destinations"
        const destinationImages = data.filter((image: ImageData) => image.category === "destinations");
        setImages(destinationImages);
        setLoading(false);
      } catch (error) {
        console.error("Error al cargar las imágenes:", error);
        setError("No se pudieron cargar las imágenes. Intenta nuevamente.");
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  if (loading) {
    return <div className="text-center text-gray-500">Cargando imágenes...</div>;
  }

  if (error) {
    return <div className="text-center text-red-500">{error}</div>;
  }

  return (
    <div className="flex flex-col mx-auto px-4 py-8 space-y-16 max-w-7xl mt-16">
      <section className="text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-8">Destino</h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed">
          Ubicado en el mágico entorno de Pirque, Club House Pirque te invita a explorar lo mejor que esta región tiene para ofrecer. Desde viñedos de renombre mundial hasta caminatas por senderos naturales, nuestro entorno es perfecto para quienes buscan un equilibrio entre aventura y tranquilidad. Descubre la cultura, la historia y la naturaleza que hacen de Pirque un destino único.
        </p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {images.map((image, index) => (
          <div key={index} className="relative w-full h-64 rounded-lg shadow-lg overflow-hidden">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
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