"use client";

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Image from "next/image";

interface ImageData {
  src: string;
  alt: string;
  caption: string;
  category: string;
}

export const Carousels = () => {
  const [images, setImages] = useState<ImageData[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await fetch("/api/images");

        if (!response.ok) {
          throw new Error(`Error al cargar las imágenes: ${response.statusText}`);
        }

        const data = await response.json();

        // Filtrar imágenes con la categoría "carousel"
        const carouselImages = data.filter((image: ImageData) => image.category === "carousel");
        setImages(carouselImages);
      } catch (error) {
        console.error("Error al cargar las imágenes:", error);
        setError("No se pudieron cargar las imágenes. Intenta nuevamente.");
      }
    };

    fetchImages();
  }, []);

  if (error) {
    return <div className="text-center text-red-500">{error}</div>;
  }

  return (
    <div className="w-screen h-screen">
      <Swiper
        modules={[Autoplay]}
        loop={images.length > 1} // Habilitar loop solo si hay más de una imagen
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        spaceBetween={0}
        slidesPerView={1}
        slidesPerGroup={1}
        className="w-full h-full"
      >
        {images.map((image, index) => (
          <SwiperSlide key={index} className="relative">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              className="object-cover"
            />
            <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-50 p-4 text-white">
              <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-center">
                {image.caption}
              </h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};