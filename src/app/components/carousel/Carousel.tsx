"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules"; // Eliminamos Navigation ya que no necesitamos las flechas
import "swiper/css";
import Image from "next/image";

export const Carousels = () => {
  const images = [
    {
      src: "/img/ClubHouse.jpg",
      alt: "Club House",
      caption: "El Encanto de lo Familiar en el Corazón de la Naturaleza",
    },
    {
      src: "/img/ClubHouse1.jpg",
      alt: "Club House 1",
      caption: "Disfruta de una estancia única rodeada de naturaleza",
    },
    {
      src: "/img/ClubHouse2.jpg",
      alt: "Club House 2",
      caption: "Un lugar perfecto para desconectar y relajarse",
    },
    {
      src: "/img/ClubHouse3.jpg",
      alt: "Club House 3",
      caption: "Aventura y tranquilidad en un solo lugar",
    },
    {
      src: "/img/ClubHouse4.jpg",
      alt: "Club House 4",
      caption: "Ideal para compartir con familia y amigos",
    },
    {
      src: "/img/ClubHouse5.jpg",
      alt: "Club House 5",
      caption: "Habitaciones cómodas y acogedoras",
    },
    {
      src: "/img/ClubHouse6.jpg",
      alt: "Club House 6",
      caption: "Despierta rodeado de paisajes impresionantes",
    },
    {
      src: "/img/ClubHouse9.jpg",
      alt: "Club House 7",
      caption: "Un rincón perfecto para cada momento",
    },
  ];

  return (
    <div className="w-screen h-screen">
      <Swiper
        modules={[Autoplay]}
        loop
        autoplay={{
          delay: 5000, // Tiempo entre transiciones (3 segundos)
          disableOnInteraction: false, // Continúa automáticamente incluso si hay interacción
        }}
        spaceBetween={0}
        slidesPerView={1}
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
