import Link from "next/link";

interface ReservaProps {
    text: string;
    className?: string;
}

export const Reserva = ({ text, className }: ReservaProps) => {
    const fixedHref = "/Contact"; // Dirección fija

    return (
        <Link
            href={fixedHref}
            className={`relative inline-block px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 lg:px-10 lg:py-5 text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-white bg-gradient-to-r from-secondary to-primary rounded-full shadow-lg hover:from-primary hover:to-secondary focus:outline-none focus:ring-4 focus:ring-secondary transform hover:scale-105 active:scale-95 transition-transform duration-300 ease-in-out ${className}`}
        >
            <span className="absolute inset-0 w-full h-full bg-white opacity-20 rounded-full animate-pulse"></span>
            <span className="relative">{text}</span>
        </Link>
    );
};
