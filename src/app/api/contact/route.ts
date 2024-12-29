import { NextResponse } from "next/server";
import { MailerSend, EmailParams, Recipient, Sender } from "mailersend";

const apiKey = process.env.MAILERSEND_API_KEY;

if (!apiKey) {
  throw new Error("MAILERSEND_API_KEY no está definido. Verifica tu archivo .env.");
}

const mailersend = new MailerSend({
  apiKey,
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

    // Validar y asegurar que el asunto sea válido
    const validSubjects = ["Reserva", "Información", "Otro"];
    const finalSubject = validSubjects.includes(subject) ? subject : "Otro";

    // Configurar remitente y destinatarios
    const sender = new Sender("reservas@clubhousepirque.cl", "Club House Pirque");

    // Configuración de los correos
    const adminEmailParams = new EmailParams()
      .setFrom(sender)
      .setTo([new Recipient("reservas@clubhousepirque.cl", "Administrador")])
      .setSubject(`Nuevo mensaje de: ${name}`)
      .setHtml(`
        <p><strong>Nombre:</strong> ${name}</p>
        <p><strong>Correo Electrónico:</strong> ${email}</p>
        <p><strong>Asunto:</strong> ${finalSubject}</p>
        <p><strong>Mensaje:</strong></p>
        <p>${message}</p>
      `);

    const userEmailParams = new EmailParams()
      .setFrom(sender)
      .setTo([new Recipient(email, name)])
      .setSubject("Confirmación: Hemos recibido tu mensaje")
      .setHtml(`
        <p>Hola ${name},</p>
        <p>Gracias por contactarte con <strong>Club House Pirque</strong>. Hemos recibido tu mensaje y nos pondremos en contacto contigo lo antes posible.</p>
        <p><strong>Detalles de tu mensaje:</strong></p>
        <p><strong>Asunto:</strong> ${finalSubject}</p>
        <p><strong>Mensaje:</strong> ${message}</p>
        <p>Saludos,</p>
        <p><strong>Club House Pirque</strong></p>
      `);

    // Enviar los correos de forma concurrente
    const [adminResponse, userResponse] = await Promise.all([
      mailersend.email.send(adminEmailParams),
      mailersend.email.send(userEmailParams),
    ]);

    // Logs de éxito
    console.log("Correo enviado al administrador:", adminResponse);
    console.log("Correo enviado al usuario:", userResponse);

    // Responder con éxito
    return NextResponse.json(
      { message: "¡Correo enviado con éxito tanto al administrador como al usuario!" },
      { status: 200 }
    );
  } catch (error) {
    // Manejo robusto de errores
    if (error instanceof Error) {
      console.error("Error al enviar correo:", error.message);
    } else {
      console.error("Error desconocido:", error);
    }

    return NextResponse.json(
      { error: "Hubo un error al enviar el mensaje." },
      { status: 500 }
    );
  }
}
