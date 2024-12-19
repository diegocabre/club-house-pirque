import { NextResponse } from "next/server";

export async function GET() {
  const images = [
    {
      src: "/img/ClubHouse.jpg",
      alt: "Club House",
      caption: "El Encanto de lo Familiar en el Corazón de la Naturaleza",
    },
    {
      src: "/img/ClubHouse1.jpg",
      alt: "Club House 1",
      caption: "Disfruta de una estancia única rodeada de naturaleza",
    },
    {
      src: "/img/ClubHouse2.jpg",
      alt: "Club House 2",
      caption: "Un lugar perfecto para desconectar y relajarse",
    },
    {
      src: "/img/ClubHouse3.jpg",
      alt: "Club House 3",
      caption: "Aventura y tranquilidad en un solo lugar",
    },
    {
      src: "/img/ClubHouse4.jpg",
      alt: "Club House 4",
      caption: "Ideal para compartir con familia y amigos",
    },
    {
      src: "/img/ClubHouse5.jpg",
      alt: "Club House 5",
      caption: "Habitaciones cómodas y acogedoras",
    },
    {
      src: "/img/ClubHouse6.jpg",
      alt: "Club House 6",
      caption: "Despierta rodeado de paisajes impresionantes",
    },
    {
      src: "/img/ClubHouse9.jpg",
      alt: "Club House 7",
      caption: "Un rincón perfecto para cada momento",
    },
  ];

  return NextResponse.json(images);
}