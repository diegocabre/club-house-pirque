import { NextResponse } from "next/server";

export async function GET() {
  const images = [
    {
      src: "/img/ClubHouse.jpg",
      alt: "Club House",
      caption: "El Encanto de lo Familiar en el Corazón de la Naturaleza",
      category:"carousel"
    },
    {
      src: "/img/ClubHouse1.jpg",
      alt: "Club House 1",
      caption: "Disfruta de una estancia única rodeada de naturaleza",
      category:"carousel"
    },
    {
      src: "/img/ClubHouse2.jpg",
      alt: "Club House 2",
      caption: "Un lugar perfecto para desconectar y relajarse",
      category:"carousel"
    },
    {
      src: "/img/ClubHouse3.jpg",
      alt: "Club House 3",
      caption: "Aventura y tranquilidad en un solo lugar",
      category:"carousel"
    },
    {
      src: "/img/ClubHouse4.jpg",
      alt: "Club House 4",
      caption: "Ideal para compartir con familia y amigos",
      category:"carousel"
    },
    {
      src: "/img/ClubHouse5.jpg",
      alt: "Club House 5",
      caption: "Habitaciones cómodas y acogedoras",
      category:"carousel"
    },
    {
      src: "/img/ClubHouse6.jpg",
      alt: "Club House 6",
      caption: "Despierta rodeado de paisajes impresionantes",
      category:"carousel"
    },
    {
      src: "/img/ClubHouse9.jpg",
      alt: "Club House 7",
      caption: "Un rincón perfecto para cada momento",
      category:"carousel"
    },
    {
      src: "/img/terraza2.jpg",
      alt: "Familia desayunando",
      caption: "Desayuno en la terraza",
      category: "about-us",
    },
    {
      src: "/img/terraza.jpg",
      alt: "Fogata",
      caption: "Fogata nocturna",
      category: "about-us",
    },
    {
      src:"/img/reception.jpg",
      alt: "Recepcion",
      caption: "Recepcion",
      category: "about-us2"
    },
    {
      src:"/img/ClubHouse10.jpg",
      alt:"Piscina",
      caption:"Piscina",
      category:"about-us2"
    }
  ];

  return NextResponse.json(images);
}