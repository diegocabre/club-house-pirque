"use client";
import Link from "next/link";
import React, { useState } from "react";
import Image from "next/image";
import { FaInstagram } from "react-icons/fa";

const ContactItem = ({
  label,
  link,
  text,
  external = false,
}: {
  label: string;
  link: string;
  text: string;
  external?: boolean;
}) => (
  <li className="text-sm sm:text-base">
    <span className="font-semibold">{label}:</span>{" "}
    <a
      href={link}
      className="text-secondary underline hover:text-secondary-hover"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {text}
    </a>
  </li>
);

const SocialIcon = ({
  href,
  ariaLabel,
  icon,
}: {
  href: string;
  ariaLabel: string;
  icon: React.ReactNode;
}) => (
  <Link
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={ariaLabel}
    className="relative group"
  >
    <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 shadow-lg group-hover:ring-2 group-hover:ring-offset-2 group-hover:ring-white transition-all duration-300">
      {icon}
    </div>
  </Link>
);

export const Footer = () => {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [message, setMessage] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { name, email } = formData;

    if (!name || !email) {
      setMessage("Por favor, completa todos los campos.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setMessage("Por favor, ingresa un correo electrónico válido.");
      return;
    }

    setIsSubmitting(true);
    setMessage("");

    try {
      const response = await fetch("/api/email/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email }),
      });

      if (response.ok) {
        setMessage("¡Gracias por suscribirte! Pronto recibirás nuestras novedades.");
        setFormData({ name: "", email: "" });
      } else {
        const data = await response.json();
        setMessage(data.error || "Hubo un error. Intenta nuevamente.");
      }
    } catch (error) {
      console.error("Error al enviar solicitud:", error);
      setMessage("Error al enviar tu solicitud. Por favor, inténtalo nuevamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-primary text-white">
      {/* Suscripción al boletín */}
      <section className="relative flex items-center justify-center text-white">
        {/* Imagen de fondo */}
        <div className="absolute inset-0 -z-10">
          <Image
            src="/img/oferta.jpg"
            alt="Oferta"
            fill
            priority
            style={{ objectFit: "cover" }}
            className="opacity-70"
          />
        </div>

        {/* Contenido principal */}
        <div className="relative mx-auto px-6 py-20 text-center">
          <h2 className="text-lg sm:text-2xl lg:text-3xl font-bold">
            ¿Quieres recibir nuestras últimas novedades y ofertas?
          </h2>
          <p className="mt-6 text-sm sm:text-base lg:text-lg text-gray-200">
            Suscríbete a nuestro boletín y sé el primero en enterarte de nuestras promociones.
          </p>
          <form className="mt-8" onSubmit={handleSubmit}>
            <div className="space-y-6">
              <div>
                <label htmlFor="name" className="sr-only">
                  Nombre
                </label>
                <input
                  className="w-full rounded-full border-gray-300 bg-gray-100 p-4 text-sm sm:text-base font-medium text-gray-700"
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Tu nombre"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="relative">
                <label htmlFor="email" className="sr-only">
                  Email
                </label>
                <input
                  className="w-full rounded-full border-gray-300 bg-gray-100 p-4 pr-32 text-sm sm:text-base font-medium text-gray-700"
                  id="email"
                  name="email"
                  type="email"
                  placeholder="tuemail@ejemplo.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-secondary px-5 py-3 text-sm sm:text-base font-medium text-tertiary transition hover:bg-gradient-to-r hover:from-secondary hover:to-primary"
                >
                  {isSubmitting ? "Enviando..." : "Suscribirse"}
                </button>
              </div>
            </div>
          </form>
          {message && (
            <p className="mt-6 text-sm sm:text-base lg:text-lg text-center text-gray-100">
              {message}
            </p>
          )}
        </div>
      </section>

      {/* Información general */}
      <section className="mx-auto max-w-7xl px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Acerca de */}
        <div className="flex flex-col items-start min-h-[150px]">
          <h3 className="text-lg sm:text-xl font-semibold">Acerca de Club House Pirque</h3>
          <p className="mt-6 text-sm sm:text-base text-gray-200 text-left">
            Somos un refugio íntimo en el corazón de Pirque, rodeados de naturaleza y tranquilidad.
            Ofrecemos una experiencia única con 12 habitaciones diseñadas para tu comodidad.
          </p>
        </div>

        {/* Contacto */}
        <div className="flex flex-col items-start min-h-[150px]">
          <h3 className="text-lg sm:text-xl font-semibold">Contáctanos</h3>
          <ul className="mt-6 space-y-4">
            <ContactItem label="Teléfono" link="tel:+56993216884" text="+56993216884" />
            <ContactItem label="Correo" link="mailto:reservas@clubhousepirque.cl" text="reservas@clubhousepirque.cl" />
            <ContactItem
              label="Dirección"
              link="https://www.google.com/maps/search/?api=1&query=Virginia+Subercaseaux+1710+Pirque,+Santiago,+Chile"
              text="Virginia Subercaseaux 1710 Pirque, Santiago, Chile"
              external
            />
          </ul>
        </div>

        {/* Redes sociales */}
        <div className="flex flex-col items-start min-h-[150px]">
          <h3 className="text-lg sm:text-xl font-semibold">Síguenos</h3>
          <div className="mt-6 flex justify-start space-x-6">
            <SocialIcon
              href="https://www.instagram.com/clubhousepirque/"
              ariaLabel="Instagram"
              icon={<FaInstagram size={28} className="text-white" />}
            />
          </div>
        </div>
      </section>
      {/* Derechos reservados */}
      <section className="bg-primary text-white mt-16 border-t border-gray-100 pt-8 text-center">
        <p className="text-sm sm:text-base text-gray-200">
          © {new Date().getFullYear()} Club House Pirque. Todos los derechos reservados.
        </p>
      </section>
    </footer >
  );
};
