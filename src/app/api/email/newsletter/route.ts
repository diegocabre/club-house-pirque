import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Configurar el transporte SMTP con Gmail
const transporter = nodemailer.createTransport({
  service: "gmail", // Gmail maneja la configuración automáticamente
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, name } = body;

    if (!email || !name) {
      return NextResponse.json(
        { error: "Faltan campos obligatorios." },
        { status: 400 }
      );
    }

    // Configurar los destinatarios
    const mailOptions = {
      from: `"Club House Pirque" <${process.env.SMTP_USER}>`,
      to: email, // Cliente
      cc: "reservas@clubhousepirque.cl", // Hotel recibe una copia
      bcc: "admin@clubhousepirque.cl", // (Opcional) Admin recibe copia oculta
      subject: "Gracias por suscribirte a Club House Pirque",
      html: `
        <p><strong>¡Gracias por suscribirte a nuestro boletín, ${name}!</strong></p>
        <p>Recibirás noticias y ofertas exclusivas sobre <strong>Club House Pirque</strong>.</p>
        <p>¡Esperamos verte pronto!</p>
      `,
      text: `¡Gracias por suscribirte a nuestro boletín, ${name}! Recibirás noticias y ofertas exclusivas sobre Club House Pirque. ¡Esperamos verte pronto!`,
    };

    // Enviar el correo
    const response = await transporter.sendMail(mailOptions);
    console.log("Correo de suscripción enviado:", response);

    return NextResponse.json(
      { message: "¡Correo enviado con éxito!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error al enviar correo:", error);
    return NextResponse.json(
      { error: "Hubo un error al procesar tu solicitud." },
      { status: 500 }
    );
  }
}
