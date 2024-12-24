"use client";

import { useState } from "react";
import Image from "next/image";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Reserva"); // Valor predeterminado
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!response.ok) {
        throw new Error("Error al enviar el mensaje");
      }

      setSuccess(true);
      setName("");
      setEmail("");
      setSubject("Reserva"); // Restablecer a la opción predeterminada
      setMessage("");
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Error desconocido");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative w-full min-h-screen flex items-center justify-center px-4 py-8">
      {/* Imagen de fondo */}
      <div className="absolute inset-0">
        <Image
          src="/img/logo2.png"
          alt="Fondo de contacto"
          fill
          sizes="100vw"
          style={{
            objectFit: "cover",
            objectPosition: "center",
          }}
          className="opacity-50"
          priority
        />
      </div>

      {/* Contenido */}
      <section className="relative z-10 bg-white bg-opacity-90 rounded-lg shadow-lg p-6 w-full max-w-md sm:max-w-lg lg:max-w-3xl">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-6 text-center">
          Contacto
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-base sm:text-lg lg:text-xl font-medium text-gray-700">
              Nombre
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-base sm:text-lg lg:text-xl font-medium text-gray-700">
              Correo Electrónico
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="subject" className="block text-base sm:text-lg lg:text-xl font-medium text-gray-700">
              Asunto
            </label>
            <select
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            >
              <option value="Reserva">Reserva</option>
              <option value="Información">Información</option>
              <option value="Otro">Otro</option>
            </select>
          </div>
          <div>
            <label htmlFor="message" className="block text-base sm:text-lg lg:text-xl font-medium text-gray-700">
              Mensaje
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
              rows={4}
            />
          </div>
          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-2 bg-primary text-white font-medium rounded-md shadow-sm hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              {loading ? "Enviando..." : "Enviar"}
            </button>
          </div>
          {success && <p className="text-green-500 text-base sm:text-lg lg:text-xl">Mensaje enviado con éxito.</p>}
          {error && <p className="text-red-500 text-base sm:text-lg lg:text-xl">{error}</p>}
        </form>
      </section>
    </main>
  );
}
