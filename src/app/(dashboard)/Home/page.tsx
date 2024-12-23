import { Carousels } from "@/app/components/carousel/Carousel";

export default function HomePage() {
  return (
    <div className="flex flex-col mx-auto">
      {/* Header */}
      <header className="flex flex-col items-center justify-center bg-primary">
        <Carousels />
      </header>

      {/* Main Content */}
      <main className="flex flex-col items-center justify-center space-y-12 mt-0">
        {/* Video Section */}
        <section className="relative w-full flex flex-col md:flex-row justify-center items-center text-white bg-gradient-to-br from-secondary via-tercer-color to-cuarto-color">
          {/* Video */}
          <div
            className="w-full md:w-1/2 h-60 sm:h-80 md:h-screen overflow-hidden relative bg-secondary bg-opacity-80 animate-fade-in"
            data-aos="fade-right"
            data-aos-duration="1000"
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
          <div
            className="w-full md:w-1/2 flex items-center justify-center bg-opacity-90 p-6 md:p-10 transition-transform duration-700 transform md:hover:scale-105 animate-slide-in-left"
            data-aos="fade-left"
            data-aos-duration="1000"
          >
            <div className="text-center px-4">
              <h2 className="text-lg sm:text-xl md:text-3xl lg:text-4xl font-bold leading-relaxed text-primary drop-shadow-md animate-fade-in">
                Descubre un refugio íntimo en Pirque, con solo 12 habitaciones diseñadas
                para ofrecerte calidez, comodidad y una experiencia única en contacto
                con la naturaleza.
              </h2>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}