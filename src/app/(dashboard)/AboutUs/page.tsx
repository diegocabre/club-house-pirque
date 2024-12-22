"use client";

import Image from "next/image";

// Define la interfaz para las imágenes
interface ImageData {
  src: string;
  alt: string;
  category: string;
}

// Datos de las imágenes directamente desde `public`
const imageData: ImageData[] = [
  { src: "/img/terraza.jpg", alt: "Terraza", category: "about-us" },
  { src: "/img/terraza2.jpg", alt: "Terraza 2", category: "about-us" },
  { src: "/img/ClubHouse10.jpg", alt: "Club House 10", category: "about-us2" },
  { src: "/img/reception.jpg", alt: "Recepción", category: "about-us2" },
];

// Filtrar imágenes por categoría y limitar en pantallas pequeñas
const filterImagesByCategory = (category: string, isSmallScreen: boolean): ImageData[] => {
  const filteredImages = imageData.filter((image) => image.category === category);
  return isSmallScreen ? filteredImages.slice(0, 1) : filteredImages;
};

export default function AboutUsPage() {
  const isSmallScreen = typeof window !== "undefined" && window.innerWidth <= 640;
  const aboutUsImages = filterImagesByCategory("about-us", isSmallScreen);
  const aboutUs2Images = filterImagesByCategory("about-us2", isSmallScreen);

  const ImageSection = ({
    images,
    title,
    description,
    reverse,
  }: {
    images: ImageData[];
    title: string;
    description: string;
    reverse?: boolean;
  }) => (
    <section
      className={`flex flex-col ${reverse ? "sm:flex-row-reverse" : "sm:flex-row"} items-center gap-8`}
    >
      <div className="sm:w-1/2 space-y-4 text-primary px-4">
        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold">{title}</h2>
        <p className="text-sm sm:text-base md:text-lg leading-relaxed">{description}</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 sm:w-1/2 relative">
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
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority={index === 0} // Solo la primera imagen tiene prioridad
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
    <div className="flex flex-col mx-auto px-4 space-y-12 max-w-7xl pt-16">
      {/* Hero Section */}
      <section className="relative w-full h-[50vh] sm:h-[70vh] flex items-center justify-center text-center text-white">
        <div className="absolute inset-0">
          <Image
            src="/img/logo2.png"
            alt="About Us"
            fill
            sizes="100vw"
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
        images={aboutUsImages}
        title="Nuestra Historia"
        description="Club House Pirque es mucho más que un hotel: es un hogar lejos de casa. Con solo 12 habitaciones, hemos creado un espacio íntimo donde el servicio personalizado y el ambiente familiar son nuestra prioridad. En el corazón de Pirque, rodeados de naturaleza y tranquilidad, nuestra misión es que cada huésped se sienta como en casa mientras disfruta de momentos inolvidables junto a sus seres queridos."
      />

      {/* Storytelling Section: about-us2 */}
      <ImageSection
        images={aboutUs2Images}
        title="El Sueño Familiar"
        description="Este sueño comenzó en 2023, cuando Walter Alvear Prelle, Ingeniero Comercial con una exitosa trayectoria en negocios, finanzas y el mundo corporativo, decidió dar un giro en su vida profesional. Inspirado por el deseo de crear un proyecto familiar, Walter fundó Club House Pirque con el objetivo de ofrecer un espacio cálido e integral, donde cada visitante pueda desconectarse del estrés cotidiano y reconectarse con lo esencial: la naturaleza, la tranquilidad y el valor de compartir en familia."
        reverse // Pasa `reverse` para invertir el orden
      />
    </div>
  );
}
