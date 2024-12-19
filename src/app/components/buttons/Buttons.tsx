"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavButtonProps {
  icon: ReactNode; // Ícono de React Icons
  label: string; // Texto del botón
  href: string; // Ruta del enlace
  onClick?: () => void; // Prop opcional para manejar clics
}

export const NavButton = ({ icon, label, href, onClick }: NavButtonProps) => {
  const pathname = usePathname(); // Obtiene la ruta actual

  // Determina si el botón está activo
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      onClick={onClick} // Llama al evento onClick si existe
      className={`flex items-center justify-center gap-2 sm:gap-4 px-4 py-2 sm:px-6 sm:py-3 rounded-full transition-colors duration-300 hover:scale-105 ${
        isActive ? "bg-secondary" : "bg-primary"
      } text-white`}
    >
      {/* Ícono */}
      <span className="text-xl sm:text-2xl">{icon}</span>

      {/* Label */}
      <span className="text-sm sm:text-base font-medium">{label}</span>
    </Link>
  );
};
