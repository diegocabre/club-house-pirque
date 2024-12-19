import { Carousels } from "@/app/components/carousel/Carousel";

export default function HomePage() {
  return (
    <div className="flex flex-col mx-auto px-4 py-8">
      {/* Header */}
      <header className="flex flex-col items-center justify-center mb-10">
        <Carousels />
      </header>

      {/* Main Content */}
      <main className="flex flex-col items-center justify-center space-y-16">
      <section className="relative w-full h-screen flex flex-col justify-center items-center text-white">
  {/* Video de Fondo */}
  <video
    className="absolute top-0 left-0 w-full h-full"
    autoPlay
    loop
    muted
    playsInline
  >
    <source src="/video/habitacion.mp4" type="video/mp4" /> 
    Tu navegador no soporta videos HTML5.
  </video>

  {/* Contenido */}
  <div className="relative z-10 bg-black bg-opacity-50 p-6 rounded-lg text-center">
    <h2 className="text-3xl sm:text-4xl font-bold leading-relaxed drop-shadow-md">
      Descubre un refugio íntimo en Pirque, con solo 12 habitaciones diseñadas
      para ofrecerte calidez, comodidad y una experiencia única en contacto con
      la naturaleza.
    </h2>
  </div>
</section>


        <section className="w-full h-screen px-4 sm:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold leading-relaxed text-center">
            Reserva tu estadía hoy y vive momentos inolvidables con quienes más quieres.
          </h2>
        </section>
      </main>
    </div>
  );
}
