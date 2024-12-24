import Link from "next/link";
import Image from "next/image";

export const Logo = () => {
  return (
    <div className="relative flex items-center justify-center">
      <div
        className="bg-secondary rounded-full shadow-lg shadow-secondary/50 hover:shadow-secondary/100 transition-shadow duration-500"
        aria-label="Ir al inicio"
      >
        <Link href="/" aria-label="Ir al inicio">
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 rounded-full overflow-hidden">
            <Image
              src="/img/logo2.png"
              alt="Logo de Club House Pirque"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority
              className="object-cover"
            />
          </div>
        </Link>
      </div>
    </div>
  );
};
