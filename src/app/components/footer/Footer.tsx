"use client";
import Link from "next/link";
import React, { useState } from "react";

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
      <div className="mx-auto px-6 py-20">
        <div className="mx-auto max-w-lg text-center">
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
      </div>

      {/* Información general */}
      <div className="bg-primary text-white">
        <div className="mx-auto px-6 py-16">
          <div className="flex flex-wrap justify-between items-start lg:items-stretch gap-10">
            {/* Acerca de */}
            <div className="flex-1 min-h-[150px]"> {/* Altura mínima para mantener alineación */}
              <h3 className="text-lg sm:text-xl font-semibold">Acerca de Club House Pirque</h3>
              <p className="mt-6 text-sm sm:text-base text-gray-200">
                Somos un refugio íntimo en el corazón de Pirque, rodeados de naturaleza y tranquilidad. Ofrecemos una experiencia única con 12 habitaciones diseñadas para tu comodidad.
              </p>
            </div>

            {/* Contacto */}
            <div className="flex-1 min-h-[150px]">
              <h3 className="text-lg sm:text-xl font-semibold">Contáctanos</h3>
              <ul className="mt-6 space-y-4">
                <li className="text-sm sm:text-base">
                  <span className="font-semibold">Teléfono:</span> +56912345678
                </li>
                <li className="text-sm sm:text-base">
                  <span className="font-semibold">Correo:</span> reservas@clubhousepirque.cl
                </li>
                <li className="text-sm sm:text-base">
                  <span className="font-semibold">Dirección:</span> Camino a Pirque, Santiago, Chile
                </li>
              </ul>
            </div>

            {/* Redes sociales */}
            <div className="flex-1 min-h-[150px] flex flex-col justify-start">
              <h3 className="text-lg sm:text-xl font-semibold">Síguenos</h3>
              <div className="mt-6 flex justify-center lg:justify-start space-x-6">
                <Link
                  href="https://www.instagram.com/clubhousepirque/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="transition-transform hover:scale-110"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M4 8a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z" />
                    <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
                    <path d="M16.5 7.5v.01" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Derechos reservados */}
      <div className="bg-primary text-white mt-16 border-t border-gray-100 pt-8 text-center">
        <p className="text-sm sm:text-base text-gray-200">
          © {new Date().getFullYear()} Club House Pirque. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

