"use client";

import { useState } from "react";
import { Logo } from "../logo/Logo";
import { NavButton } from "@/app/components/buttons/Buttons";
import { FaMapMarkerAlt, FaSpa, FaPhone, FaHotel, FaBars } from "react-icons/fa";

export const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Función para manejar el clic en un botón del menú
  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-black bg-opacity-10 text-primary backdrop-blur-md z-50 flex justify-between items-center px-4 py-3">
      {/* Logo */}
      <div className="flex items-center">
        <Logo />
      </div>

      {/* Menú para pantallas grandes */}
      <div className="hidden sm:flex gap-4">
        <NavButton icon={<FaHotel />} label="Nosotros" href="/AboutUs" />
        <NavButton icon={<FaMapMarkerAlt />} label="Destinos" href="/Destinations" />
        <NavButton icon={<FaSpa />} label="Spa" href="/SPA&Wellness" />
        <NavButton icon={<FaPhone />} label="Contáctanos" href="/Contact" />
      </div>

      {/* Menú hamburguesa para pantallas pequeñas */}
      <div className="sm:hidden flex items-center">
        <button
          className="text-white text-3xl p-2" // Aumenta el tamaño del ícono
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <FaBars />
        </button>
      </div>

      {/* Menú desplegable */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-black bg-opacity-90 flex flex-col items-center py-4 sm:hidden">
          <NavButton
            icon={<FaHotel />}
            label="Nosotros"
            href="/AboutUs"
            onClick={handleNavClick} // Cierra el menú al hacer clic
          />
          <NavButton
            icon={<FaMapMarkerAlt />}
            label="Destinos"
            href="/Destinations"
            onClick={handleNavClick} // Cierra el menú al hacer clic
          />
          <NavButton
            icon={<FaSpa />}
            label="Spa"
            href="/SPA&Wellness"
            onClick={handleNavClick} // Cierra el menú al hacer clic
          />
          <NavButton
            icon={<FaPhone />}
            label="Contáctanos"
            href="/Contact"
            onClick={handleNavClick} // Cierra el menú al hacer clic
          />
        </div>
      )}
    </nav>
  );
};

