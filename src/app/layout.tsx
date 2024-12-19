import type { Metadata } from "next";


import "./globals.css";
import { Poppins } from "next/font/google";
import { NavBar } from "./components/navbar/NavBar";
import { Footer } from "./components/footer/Footer";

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
    <html lang="en">
      <body className={`${poppins.variable} antialiased mt-70`}>
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
