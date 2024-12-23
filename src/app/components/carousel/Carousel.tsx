"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules"; // Importamos Navigation para controles
import "swiper/css";
import "swiper/css/navigation"; // CSS necesario para controles de navegación
import Image from "next/image";

const carouselImages = [
  { src: "/img/ClubHouse.jpg", alt: "Club House", caption: "El Encanto de lo Familiar" },
  { src: "/img/ClubHouse1.jpg", alt: "Club House 1", caption: "Disfruta de una estancia única" },
  { src: "/img/ClubHouse2.jpg", alt: "Club House 2", caption: "Un lugar perfecto para desconectar y relajarse" },
  { src: "/img/ClubHouse3.jpg", alt: "Club House 3", caption: "Aventura y tranquilidad en un solo lugar" },
  { src: "/img/ClubHouse4.jpg", alt: "Club House 4", caption: "Ideal para compartir con familia y amigos" },
  { src: "/img/ClubHouse5.jpg", alt: "Club House 5", caption: "Un lugar para disfrutar de la naturaleza" },
];

export const Carousels = () => {
  return (
    <div className="w-full max-w-4xl mx-auto h-[60vh] relative overflow-hidden"> {/* Reducir tamaño */}
      <Swiper
        modules={[Autoplay, Navigation]} // Habilitamos controles
        loop={carouselImages.length > 1}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        navigation // Controles manuales
        spaceBetween={0}
        slidesPerView={1}
        className="h-full w-full"
      >
        {carouselImages.map((image, index) => (
          <SwiperSlide key={index} className="relative h-full w-full">
            <Image
              src={image.src}
              alt={image.alt}
              layout="fill" // Para asegurarnos de que la imagen ocupa todo el slide
              objectFit="cover" // Mantener proporciones
              quality={100} // Alta calidad de imagen
              priority={index === 0} // Cargar la primera imagen con prioridad
            />
            <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-20 p-4 text-terciary text-bold text-center">
              <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold">{image.caption}</h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
