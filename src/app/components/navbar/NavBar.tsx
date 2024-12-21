"use client";

import { useState } from "react";
import { Logo } from "../logo/Logo";
import { NavButton } from "@/app/components/buttons/Buttons";
import { FaMapMarkerAlt, FaSpa, FaPhone, FaHotel, FaBars, FaTimes } from "react-icons/fa";

export const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Función para manejar el clic en los botones del menú
  const handleNavClick = () => {
    setIsMenuOpen(false); // Cierra el menú
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-black bg-opacity-10 text-primary backdrop-blur-md z-50 flex justify-between items-center px-4 py-3">
      {/* Logo */}
      <div className="relative flex items-center">
        <Logo />
      </div>

      {/* Menú hamburguesa para pantallas pequeñas y medianas */}
      <div className="lg:hidden flex items-center">
        <button
          className="text-white text-3xl p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Abrir menú"
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Menú para pantallas grandes */}
      <div className="hidden lg:flex gap-4 ml-8">
        <NavButton icon={<FaHotel />} label="Nosotros" href="/AboutUs" />
        <NavButton icon={<FaMapMarkerAlt />} label="Destinos" href="/Destinations" />
        <NavButton icon={<FaSpa />} label="Spa" href="/SPA&Wellness" />
        <NavButton icon={<FaPhone />} label="Contáctanos" href="/Contact" />
      </div>

      {/* Menú desplegable (pantallas pequeñas y medianas) */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-black bg-opacity-90 flex flex-col items-center py-4 space-y-4 lg:hidden">
          <NavButton
            icon={<FaHotel />}
            label="Nosotros"
            href="/AboutUs"
            onClick={handleNavClick} // Cierra el menú
          />
          <NavButton
            icon={<FaMapMarkerAlt />}
            label="Destinos"
            href="/Destinations"
            onClick={handleNavClick} // Cierra el menú
          />
          <NavButton
            icon={<FaSpa />}
            label="Spa"
            href="/SPA&Wellness"
            onClick={handleNavClick} // Cierra el menú
          />
          <NavButton
            icon={<FaPhone />}
            label="Contáctanos"
            href="/Contact"
            onClick={handleNavClick} // Cierra el menú
          />
        </div>
      )}
    </nav>
  );
};
