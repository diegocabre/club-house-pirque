import type { Metadata } from "next";
import "./globals.css";
import { Poppins } from "next/font/google";
import { NavBar } from "./components/navbar/NavBar";
import { Footer } from "./components/footer/Footer";
import { CallToAction } from "./components/calltoaction/CallToAction";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Club House Pirque",
  description: "Hotel Familiar de Pirque",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${poppins.variable} antialiased pt-16 md:pt-20 lg:pt-24`}
      >
        {/* Mobile-first: El padding-top escala según el tamaño de pantalla */}
        <main className="flex flex-col flex-grow">
          <NavBar />
          {children}
          <CallToAction
            title="Reserva tu estadía hoy y vive momentos inolvidables con quienes más quieres."
            buttonText="Reserva ahora"
            buttonHref="/Contact"
          />
          <Footer />
        </main>

      </body>
    </html>
  );
}



