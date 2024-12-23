import Link from "next/link";

interface ReservaProps {
    text: string;
    href: string;
    className?: string;
}

export const Reserva = ({ text, href, className }: ReservaProps) => {
    return (
        <Link
            href={href}
            className={`relative inline-block px-6 py-3 text-lg font-bold text-white bg-gradient-to-r from-secondary to-primary rounded-full shadow-lg hover:from-primary hover:to-secondary focus:outline-none focus:ring-4 focus:ring-secondary transform hover:scale-105 active:scale-95 transition-transform duration-300 ease-in-out ${className}`}
        >
            <span className="absolute inset-0 w-full h-full bg-white opacity-20 rounded-full animate-pulse"></span>
            <span className="relative">{text}</span>
        </Link>
    );
};
