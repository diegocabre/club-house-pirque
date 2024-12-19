import Image from "next/image";

export default function AboutUsPage() {
  return (
    <div className="flex flex-col mx-auto px-4 py-8 space-y-16 max-w-7xl">
      {/* Hero Section */}
      <section className="relative w-full h-[50vh] sm:h-[70vh] flex items-center justify-center text-center text-white">
        <Image
          src="/img/aboutus.jpg"
          alt="About Us"
          layout="fill"
          objectFit="cover"
          className="opacity-50"
          priority
        />
        <div className="relative z-10 px-6 sm:px-12 bg-black bg-opacity-60 rounded-lg py-6 sm:py-10 shadow-lg">
          <h1 className="text-3xl sm:text-5xl font-bold leading-relaxed drop-shadow-md">
            Nosotros (About Us)
          </h1>
          <p className="mt-4 text-lg sm:text-xl drop-shadow-md">
            Club House Pirque es mucho más que un hotel: es un hogar lejos de
            casa.
          </p>
        </div>
      </section>

      {/* Storytelling Section */}
      <section className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
        {/* Storytelling Text */}
        <div className="sm:w-1/2 space-y-4 text-primary px-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">
            Nuestra Historia
          </h2>
          <p className="text-lg sm:text-xl leading-relaxed">
            Club House Pirque es mucho más que un hotel: es un hogar lejos de
            casa. Con solo 12 habitaciones, hemos creado un espacio íntimo
            donde el servicio personalizado y el ambiente familiar son nuestra
            prioridad. En el corazón de Pirque, rodeados de naturaleza y
            tranquilidad, nuestra misión es que cada huésped se sienta como en
            casa mientras disfruta de momentos inolvidables junto a sus seres
            queridos.
          </p>
        </div>

        {/* Storytelling Images */}
        <div className="sm:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="relative w-full h-48 sm:h-60 rounded-lg shadow-lg overflow-hidden">
            <Image
              src="/img/terraza2.jpg"
              alt="Familia desayunando"
              layout="fill"
              objectFit="cover"
              className="hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="relative w-full h-48 sm:h-60 rounded-lg shadow-lg overflow-hidden">
            <Image
              src="/img/terraza.jpg"
              alt="Fogata"
              layout="fill"
              objectFit="cover"
              className="hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

