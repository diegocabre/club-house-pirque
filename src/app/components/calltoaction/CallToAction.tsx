"use client";

import { Reserva } from "../buttons/Reserva";

interface CallToActionProps {
    title: string;
    buttonText: string;
    buttonHref: string;
}

export const CallToAction = ({ title, buttonText, buttonHref }: CallToActionProps) => {
    return (
        <section
            className="w-full h-screen flex flex-col items-center justify-center px-4 sm:px-8 bg-gradient-to-r from-primary to-secondary text-white"
            data-aos="zoom-in"
            data-aos-duration="1000"
        >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-relaxed text-center">
                {title}
            </h2>
            <Reserva text={buttonText} href={buttonHref} className="mt-8" />
        </section>
    );
};
