import { Carousels } from "@/app/components/carousel/Carousel";

export default function HomePage() {
  return (
    <div className="flex flex-col mx-auto px-4 py-8">
      {/* Header */}
      <header className="flex flex-col items-center justify-center">
        <Carousels />
      </header>

      {/* Main Content */}
      <main className="flex flex-col items-center justify-center space-y-16">
        {/* Video Section */}
        <section className="relative w-full h-screen flex flex-col sm:flex-row justify-center items-center text-white mt-10">
          {/* Video */}
          <div
            className="w-full sm:w-1/2 h-1/2 sm:h-full overflow-hidden relative"
            data-aos="fade-right"
            data-aos-duration="1000"
          >
            <video
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="/video/habitacion.mp4" type="video/mp4" />
              Tu navegador no soporta videos HTML5.
            </video>
            <div className="absolute inset-0 bg-black bg-opacity-20 transition-opacity duration-500 hover:bg-opacity-50"></div>
          </div>

          {/* Content */}
          <div
            className="w-full sm:w-1/2 h-1/2 sm:h-full flex items-center justify-center bg-primary bg-opacity-50 p-6"
            data-aos="fade-left"
            data-aos-duration="1000"
          >
            <div className="text-center px-4">
              <h2 className="text-xl sm:text-3xl md:text-4xl font-bold leading-relaxed drop-shadow-md animate-fade-in">
                Descubre un refugio íntimo en Pirque, con solo 12 habitaciones
                diseñadas para ofrecerte calidez, comodidad y una experiencia
                única en contacto con la naturaleza.
              </h2>
            </div>
          </div>
        </section>

        {/* Call-to-Action Section */}
        <section
          className="w-full h-screen flex flex-col items-center justify-center px-4 sm:px-8 bg-gradient-to-r from-primary to-secondary text-white"
          data-aos="zoom-in"
          data-aos-duration="1000"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-relaxed text-center">
            Reserva tu estadía hoy y vive momentos inolvidables con quienes más
            quieres.
          </h2>
          <button className="mt-6 px-8 py-4 bg-secondary hover:bg-opacity-80 text-white rounded-lg text-lg font-bold transition-all duration-300 shadow-lg">
            Reserva Ahora
          </button>
        </section>
      </main>
    </div>
  );
}
