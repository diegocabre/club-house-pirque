import { Carousels } from "@/app/components/carousel/Carousel";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 space-y-4 sm:space-y-0">
        {/* Logo izquierdo */}
        <aside
          className="flex-shrink-0 w-24 h-24 sm:w-40 sm:h-40 lg:w-56 lg:h-56 relative transition-transform duration-500 hover:scale-110"
          aria-label="Logo izquierdo"
        >
          <Image
            src="/img/logo2.png"
            alt="Logo de Club House Pirque"
            fill
            className="rounded-full shadow-lg object-cover"
          />
          {/* Efecto brillante automático */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white to-transparent animate-shine"></div>
        </aside>

        {/* Carrusel en el centro */}
        <div className="flex-1 mx-auto max-w-screen-lg">
          <Carousels aria-label="Imágenes destacadas del hotel" />
        </div>

        {/* Logo derecho */}
        <aside
          className="flex-shrink-0 w-24 h-24 sm:w-40 sm:h-40 lg:w-56 lg:h-56 relative transition-transform duration-500 hover:scale-110"
          aria-label="Logo derecho"
        >
          <Image
            src="/img/logo2.png"
            alt="Logo de Club House Pirque"
            fill
            className="rounded-full shadow-lg object-cover"
          />
          {/* Efecto brillante automático */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white to-transparent animate-shine"></div>
        </aside>
      </header>

      {/* Main Content */}
      <main className="flex flex-col items-center justify-center space-y-12">
        {/* Video Section */}
        <section
          className="relative w-full flex flex-col md:flex-row justify-center items-center text-white bg-gradient-to-br from-secondary via-tercer-color to-cuarto-color"
          aria-labelledby="video-section-title"
        >
          {/* Video */}
          <div
            className="w-full md:w-1/2 h-60 sm:h-80 md:h-screen overflow-hidden relative bg-secondary bg-opacity-80 animate-fade-in"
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

          {/* Content */}
          <article
            className="w-full md:w-1/2 flex items-center justify-center bg-opacity-90 p-6 md:p-10 transition-transform duration-700 transform md:hover:scale-105 animate-slide-in-left"
            data-aos="fade-left"
            data-aos-duration="1000"
          >
            <div className="text-center px-4">
              <h2
                id="video-section-title"
                className="text-lg sm:text-xl md:text-3xl lg:text-4xl font-bold leading-relaxed text-primary drop-shadow-md animate-fade-in"
              >
                Descubre un refugio íntimo en Pirque. Contamos con 12 habitaciones diseñadas para ofrecerte calidez,
                comodidad y una experiencia única en contacto con la naturaleza.
              </h2>
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}
