"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface ImageData {
  src: string;
  alt: string;
  category: string;
  caption: string;
}

export default function SpaAndWellnessPage() {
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

        // Filtrar imágenes con la categoría "spa"
        const spaImages = data.filter((image: ImageData) => image.category === "spa");
        setImages(spaImages);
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
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-8">Spa & Wellness</h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed">
          Tu bienestar, nuestra prioridad. En Club House Pirque, creemos que el cuidado personal es esencial para una vida plena. Nuestro SPA & Wellness te ofrece un espacio diseñado para relajarte, desconectarte y recargar energías. Desde terapias relajantes hasta masajes revitalizantes, aquí encontrarás el equilibrio que necesitas.
        </p>
      </section>

      <section className="relative w-full h-96 rounded-lg shadow-lg overflow-hidden">
        <video className="w-full h-full object-cover" autoPlay loop muted>
          <source src="/video/spa1.mp4" type="video/mp4" />
          Tu navegador no soporta la reproducción de videos.
        </video>
        <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-50 p-4 text-white">
          <p className="text-sm sm:text-base lg:text-lg font-semibold text-center">
            Disfruta de nuestro Spa & Wellness en un entorno natural único.
          </p>
        </div>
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