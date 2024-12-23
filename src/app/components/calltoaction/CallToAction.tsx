"use client";

import { Reserva } from "../buttons/Reserva";
import Image from "next/image";

interface CallToActionProps {
    title: string;
    buttonText: string;
    buttonHref: string;
}

export const CallToAction = ({ title, buttonText, buttonHref }: CallToActionProps) => {
    return (
        <section
            className="relative w-full h-screen flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 text-white"
            data-aos="zoom-in"
            data-aos-duration="1000"
        >
            {/* Imagen de fondo */}
            <div className="absolute inset-0">
                <Image
                    src="/img/reserva.jpg" // Reemplaza con la ruta de tu imagen
                    alt="Background"
                    fill
                    priority
                    style={{
                        objectFit: "cover",
                        objectPosition: "center",
                    }}
                    className="opacity-70 sm:opacity-80 md:opacity-90"
                />
                <div className="absolute inset-0 bg-black bg-opacity-60 sm:bg-opacity-50 md:bg-opacity-40"></div> {/* Superposición */}
            </div>

            {/* Contenido */}
            <h2 className="relative z-10 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-snug text-center text-shadow-lg animate-fade-in">
                {title}
            </h2>
            <Reserva
                text={buttonText}
                href={buttonHref}
                className="mt-6 sm:mt-8 md:mt-10 relative z-10"
            />
        </section>
    );
};


