"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules"; // Importamos Pagination para controles
import "swiper/css";
import "swiper/css/pagination"; // CSS necesario para controles de paginación
import Image from "next/image";

const carouselImages = [
  { src: "/img/ClubHouse5.jpg", alt: "Club House 5", caption: "Un lugar para disfrutar de la naturaleza" },
  { src: "/img/ClubHouse.jpg", alt: "Club House", caption: "El Encanto de lo Familiar" },
  { src: "/img/ClubHouse1.jpg", alt: "Club House 1", caption: "Disfruta de una estancia única" },
  { src: "/img/ClubHouse2.jpg", alt: "Club House 2", caption: "Un lugar perfecto para desconectar y relajarse" },
  { src: "/img/ClubHouse3.jpg", alt: "Club House 3", caption: "Aventura y tranquilidad en un solo lugar" },
  { src: "/img/ClubHouse4.jpg", alt: "Club House 4", caption: "Ideal para compartir con familia y amigos" },
  { src: "/img/ClubHouse6.jpg", alt: "Club House 6", caption: "Espacios para descansar y relajarse" },
  { src: "/img/ClubHouse9.jpg", alt: "Club House 9", caption: "Tus eventos se llevarán a otro nivel" },
  { src: "/img/ClubHouse10.jpg", alt: "Club House 10", caption: "La naturaleza te invita a descansar" },
];

export const Carousels = () => {
  return (
    <div className="w-full max-w-4xl mx-auto h-[40vh] sm:h-[50vh] md:h-[60vh] lg:h-[70vh] relative overflow-hidden">
      <Swiper
        modules={[Autoplay, Pagination]} // Habilitamos controles
        loop={carouselImages.length > 1}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }} // Controles de paginación
        spaceBetween={0}
        slidesPerView={1}
        className="h-full w-full"
      >
        {carouselImages.map((image, index) => (
          <SwiperSlide key={index} className="relative h-full w-full">
            <Image
              src={image.src}
              alt={image.alt}
              fill // Para asegurarnos de que la imagen ocupa todo el slide
              style={{ objectFit: "cover" }} // Mantener proporciones
              quality={100} // Alta calidad de imagen
              priority={index === 0} // Cargar la primera imagen con prioridad
            />
            <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-50 p-4 text-white text-center">
              <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">{image.caption}</h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};