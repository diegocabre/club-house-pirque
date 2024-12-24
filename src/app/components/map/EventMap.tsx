"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css"; // Importa los estilos de Leaflet
import { Icon, LatLngTuple } from "leaflet"; // Importa el tipo LatLngTuple y Icon
import Link from "next/link";
import { FaGoogle, FaWaze } from "react-icons/fa"; // Íconos de React Icons

// Define un icono personalizado
const customIcon = new Icon({
    iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
    shadowSize: [41, 41],
});

export default function EventMap() {
    const hotelPosition: LatLngTuple = [-33.64214897453549, -70.59122690000001]; // Coordenadas del hotel

    return (
        <div className="relative z-0 w-full h-full">
            <MapContainer
                center={hotelPosition}
                zoom={13}
                scrollWheelZoom={false}
                style={{ height: "400px", width: "100%" }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={hotelPosition} icon={customIcon}>
                    <Popup>
                        <div className="text-center">
                            <strong>Hotel Club House Pirque</strong>
                            <br />
                            Dirección: Virginia Subercaseaux 1710, Pirque, Chile.
                            <br />
                            <div className="mt-4 flex flex-col space-y-2">
                                <Link
                                    href={`https://www.google.com/maps?q=${hotelPosition[0]},${hotelPosition[1]}`}
                                    target="_blank"
                                    className="flex items-center justify-center gap-2 text-blue-500 hover:text-blue-700 transition"
                                >
                                    <FaGoogle className="text-lg" />
                                    Abrir en Google Maps
                                </Link>
                                <Link
                                    href={`https://waze.com/ul?ll=${hotelPosition[0]},${hotelPosition[1]}&navigate=yes`}
                                    target="_blank"
                                    className="flex items-center justify-center gap-2 text-blue-500 hover:text-blue-700 transition"
                                >
                                    <FaWaze className="text-lg" />
                                    Abrir en Waze
                                </Link>
                            </div>
                        </div>
                    </Popup>
                </Marker>
            </MapContainer>
        </div>
    );
}
