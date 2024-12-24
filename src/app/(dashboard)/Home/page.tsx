"use client";

import { Carousels } from "@/app/components/carousel/Carousel";
import dynamic from "next/dynamic";

const EventMap = dynamic(() => import("@/app/components/map/EventMap"), {
  ssr: false,
});

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Carrusel de pantalla completa */}
      <section className="w-full h-screen">
        <Carousels />
      </section>

      {/* Contenido principal */}
      <main className="flex flex-col items-center justify-center space-y-12 bg-gradient-to-br from-secondary via-tercer-color to-cuarto-color text-white">
        {/* Video y Contenido */}
        <section
          className="relative w-full grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6 p-6 md:p-12 lg:p-16"
          aria-labelledby="video-section-title"
        >
          {/* Video */}
          <div
            className="min-h-[50vh] md:min-h-[60vh] lg:min-h-[70vh] overflow-hidden relative rounded-lg shadow-lg"
            data-aos="fade-right"
            data-aos-duration="1000"
            aria-label="Video sobre las habitaciones del hotel"
          >
            <video
              className="absolute inset-0 w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="/video/habitacion.mp4" type="video/mp4" />
              Tu navegador no soporta videos HTML5.
            </video>
            <div className="absolute inset-0 bg-primary bg-opacity-30 transition-opacity duration-500 hover:bg-opacity-50"></div>
          </div>


          <article
            className="min-h-[50vh] md:min-h-[60vh] lg:min-h-[70vh] flex flex-col items-center justify-center bg-opacity-90 p-6 md:p-10 lg:p-12 rounded-lg shadow-lg bg-gradient-to-br from-primary via-white/10 to-primary/80"
            data-aos="fade-left"
            data-aos-duration="1000"
          >
            <div className="text-center px-4 max-w-[90%] sm:max-w-[80%] md:max-w-[70%] mx-auto">
              <h2
                id="video-section-title"
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-snug md:leading-normal"
              >
                Descubre un refugio íntimo en Pirque. Contamos con 12 habitaciones diseñadas para ofrecerte calidez,
                comodidad y una experiencia única en contacto con la naturaleza.
              </h2>
            </div>
          </article>

        </section>

        {/* Mapa */}
        <div
          aria-label="Ubicación del hotel"
          className="w-full h-80 sm:h-96 md:h-[50vh] lg:h-[60vh] rounded-lg overflow-hidden shadow-lg mt-6 px-6 md:px-12 lg:px-16"
        >
          <EventMap />
        </div>
      </main>


    </div>
  );
}
