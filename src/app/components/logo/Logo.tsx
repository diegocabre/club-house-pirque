import Link from "next/link";
import Image from "next/image";

export const Logo = () => {
  return (
    <div className="relative flex items-center justify-center">
      <div className="bg-secondary rounded-full shadow-lg shadow-secondary/50 hover:shadow-secondary/100 transition-shadow duration-300">
        <Link href="/">
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 rounded-full overflow-hidden">
            <Image
              src="/img/logo.png"
              alt="logo"
              fill
              priority
              className="object-cover"
            />
          </div>
        </Link>
      </div>
    </div>
  );
};