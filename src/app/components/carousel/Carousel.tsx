"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Image from "next/image";

const carouselImages = [
  { src: "/img/ClubHouse.jpg", alt: "Club House", caption: "El Encanto de lo Familiar", category: "carousel" },
  { src: "/img/ClubHouse1.jpg", alt: "Club House 1", caption: "Disfruta de una estancia única", category: "carousel" },
  { src: "/img/ClubHouse2.jpg", alt: "Club House 2", caption: "Un lugar perfecto para desconectar y relajarse", category: "carousel" },
  { src: "/img/ClubHouse3.jpg", alt: "Club House 3", caption: "Aventura y tranquilidad en un solo lugar", category: "carousel" },
  { src: "/img/ClubHouse4.jpg", alt: "Club House 4", caption: "Ideal para compartir con familia y amigos", category: "carousel" },
  { src: "/img/ClubHouse5.jpg", alt: "Club House 5", caption: "Un lugar para disfrutar de la naturaleza", category: "carousel" },
  { src: "/img/ClubHouse6.jpg", alt: "Club House 6", caption: "Disfruta de la naturaleza en su máxima expresión", category: "carousel" },
  { src: "/img/ClubHouse9.jpg", alt: "Club House 7", caption: "Ven a descubrir lo maravilloso", category: "carousel" },
  { src: "/img/ClubHouse10.jpg", alt: "Club House 8", caption: "Un lugar perfecto para desconectar y relajarse", category: "carousel" },
];

export const Carousels = () => {
  return (
    <div className="w-screen h-screen">
      <Swiper
        modules={[Autoplay]}
        loop={carouselImages.length > 1}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        spaceBetween={0}
        slidesPerView={1}
        slidesPerGroup={1}
        className="w-full h-full"
      >
        {carouselImages.map((image, index) => (
          <SwiperSlide key={index} className="relative">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={index === 0}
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

