import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Configurar el transporte SMTP con las variables de entorno
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587, // Usa 465 si necesitas SSL
  secure: false, // Cambia a `true` si usas el puerto 465
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function POST(req: Request) {
  try {
    // Parsear el cuerpo de la solicitud
    const body = await req.json();
    const { name, email, subject, message } = body;

    // Validar los campos requeridos
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Todos los campos son obligatorios." },
        { status: 400 }
      );
    }

    // Validar el asunto
    const validSubjects = ["Reserva", "Información", "Otro"];
    const finalSubject = validSubjects.includes(subject) ? subject : "Otro";

    // Configurar el correo para el administrador
    const adminMailOptions = {
      from: `"Club House Pirque" <${process.env.SMTP_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: `Nuevo mensaje de: ${name}`,
      html: `
        <p><strong>Nombre:</strong> ${name}</p>
        <p><strong>Correo Electrónico:</strong> ${email}</p>
        <p><strong>Asunto:</strong> ${finalSubject}</p>
        <p><strong>Mensaje:</strong></p>
        <p>${message}</p>
      `,
    };

    // Configurar el correo para el usuario
    const userMailOptions = {
      from: `"Club House Pirque" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Confirmación: Hemos recibido tu mensaje",
      html: `
        <p>Hola ${name},</p>
        <p>Gracias por contactarte con <strong>Club House Pirque</strong>. Hemos recibido tu mensaje y nos pondremos en contacto contigo lo antes posible.</p>
        <p><strong>Detalles de tu mensaje:</strong></p>
        <p><strong>Asunto:</strong> ${finalSubject}</p>
        <p><strong>Mensaje:</strong> ${message}</p>
        <p>Saludos,</p>
        <p><strong>Club House Pirque</strong></p>
      `,
    };

    // Enviar los correos de forma concurrente
    const [adminResponse, userResponse] = await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(userMailOptions),
    ]);

    console.log("Correo enviado al administrador:", adminResponse);
    console.log("Correo enviado al usuario:", userResponse);

    return NextResponse.json(
      { message: "¡Correo enviado con éxito tanto al administrador como al usuario!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error al enviar correo:", error);
    return NextResponse.json(
      { error: "Hubo un error al enviar el mensaje." },
      { status: 500 }
    );
  }
}

