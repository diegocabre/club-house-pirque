import { NextResponse } from "next/server";
import path from "path";
import { promises as fs } from "fs";

export async function GET() {
  try {
    const jsonDirectory = path.join(process.cwd(), "public");
    const fileContents = await fs.readFile(jsonDirectory + "/images.json", "utf8");
    const images = JSON.parse(fileContents);

    return NextResponse.json(images);
  } catch (error) {
    console.error("Error al cargar las imágenes:", error);
    return NextResponse.json({ error: "Error al cargar las imágenes." }, { status: 500 });
  }
}