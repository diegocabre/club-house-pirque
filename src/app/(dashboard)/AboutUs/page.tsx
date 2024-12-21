"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// Define la interfaz para las imágenes
interface ImageData {
  src: string;
  alt: string;
  category: string;
}

export default function AboutUsPage() {
  const [images, setImages] = useState<{ aboutUs: ImageData[]; aboutUs2: ImageData[] }>({
    aboutUs: [],
    aboutUs2: [],
  });
  const [loading, setLoading] = useState(true); // Estado de carga
  const [error, setError] = useState<string | null>(null); // Estado de error

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await fetch("/api/images");

        if (!response.ok) {
          throw new Error(`Error al cargar las imágenes: ${response.statusText}`);
        }

        const data = await response.json();

        // Filtrar imágenes por categoría
        const filteredImages = {
          aboutUs: data.filter((image: ImageData) => image.category === "about-us"),
          aboutUs2: data.filter((image: ImageData) => image.category === "about-us2"),
        };

        // Asignar imágenes filtradas a los estados correspondientes
        setImages(filteredImages);
        setLoading(false); // Finaliza la carga
      } catch (err) {
        console.error("Error al cargar las imágenes:", err);
        setError("Error al cargar las imágenes.");
        setLoading(false); // Finaliza la carga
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

  const ImageSection = ({ images, title, description }: { images: ImageData[]; title: string; description: string }) => (
    <section className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
      <div className="sm:w-1/2 space-y-4 text-primary px-4">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold">{title}</h2>
        <p className="text-base sm:text-lg md:text-xl leading-relaxed">{description}</p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-6 sm:w-1/2 relative">
        {images.length > 0 ? (
          images.map((image, index) => (
            <div
              key={index}
              className="relative w-full h-40 sm:h-48 md:h-60 rounded-lg shadow-lg overflow-hidden"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))
        ) : (
          <p className="col-span-2 text-center text-gray-500">No se encontraron imágenes para esta categoría.</p>
        )}
      </div>
    </section>
  );

  return (
    <div className="flex flex-col mx-auto px-4 py-8 space-y-16 max-w-7xl">
      {/* Hero Section */}
      <section className="relative w-full h-[50vh] sm:h-[70vh] flex items-center justify-center text-center text-white">
        <div className="absolute inset-0">
          <Image
            src="/img/logo2.png"
            alt="About Us"
            fill
            priority
            className="object-cover opacity-50"
          />
        </div>
        <div className="relative z-10 px-6 sm:px-12 bg-black bg-opacity-60 rounded-lg py-6 sm:py-10 shadow-lg">
          <h2 className="mt-4 text-lg sm:text-2xl md:text-4xl drop-shadow-md">
            Club House Pirque es mucho más que un hotel: es un hogar lejos de casa.
          </h2>
        </div>
      </section>

      {/* Storytelling Section: about-us */}
      <ImageSection
        images={images.aboutUs}
        title="Nuestra Historia"
        description="Club House Pirque es mucho más que un hotel: es un hogar lejos de casa. Con solo 12 habitaciones, hemos creado un espacio íntimo donde el servicio personalizado y el ambiente familiar son nuestra prioridad. En el corazón de Pirque, rodeados de naturaleza y tranquilidad, nuestra misión es que cada huésped se sienta como en casa mientras disfruta de momentos inolvidables junto a sus seres queridos."
      />

      {/* Storytelling Section: about-us2 */}
      <ImageSection
        images={images.aboutUs2}
        title=""
        description="Este sueño comenzó en 2023, cuando Walter Alvear Prelle, Ingeniero Comercial con una exitosa trayectoria en negocios, finanzas y el mundo corporativo, decidió dar un giro en su vida profesional. Inspirado por el deseo de crear un proyecto familiar, Walter fundó Club House Pirque con el objetivo de ofrecer un espacio cálido e integral, donde cada visitante pueda desconectarse del estrés cotidiano y reconectarse con lo esencial: la naturaleza, la tranquilidad y el valor de compartir en familia."
      />
    </div>
  );
}