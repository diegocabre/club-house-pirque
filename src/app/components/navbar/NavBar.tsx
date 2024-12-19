import { Logo } from "../logo/Logo";
import { NavButton } from "@/app/components/buttons/Buttons";
import { FaMapMarkerAlt, FaSpa, FaPhone, FaHotel } from "react-icons/fa";

export const NavBar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-black bg-opacity-10 text-primary backdrop-blur-md z-50 flex justify-between items-center px-4 py-3">
      <div className="flex items-center">
        <Logo />
      </div>
      <div className="hidden sm:flex gap-4">
        <NavButton icon={<FaHotel />} label="Nosotros" href="/AboutUs" />
        <NavButton icon={<FaMapMarkerAlt />} label="Destinos" href="/Destinations" />
        <NavButton icon={<FaSpa />} label="Spa" href="/SPA&Wellness" />
        <NavButton icon={<FaPhone />} label="Contáctanos" href="/Contact" />
      </div>
      <div className="flex sm:hidden">
        {/* Botón para menú en pantallas móviles */}
        <NavButton icon={<FaHotel />} label="Menú" href="#" />
      </div>
    </nav>
  );
};



