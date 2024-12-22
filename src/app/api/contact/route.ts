import { NextResponse } from "next/server";
import { MailerSend, EmailParams, Recipient, Sender } from "mailersend";

// Instancia de MailerSend
const apiKey = process.env.MAILERSEND_API_KEY;

if (!apiKey) {
  throw new Error("MAILERSEND_API_KEY no está definido. Verifica tu archivo .env.");
}

const mailersend = new MailerSend({
  apiKey,
});

// Manejo del método POST
export async function POST(req: Request) {
  try {
    // Parsear el cuerpo de la solicitud
    const body = await req.json();
    const { name, email, subject, message } = body;

    // Validar los campos requeridos
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Todos los campos (name, email, subject, message) son obligatorios." },
        { status: 400 }
      );
    }

    // Configurar remitente y destinatarios
    const sender = new Sender("reservas@clubhousepirque.cl", "Club House Pirque");

    // Primer correo: Para el administrador
    const adminEmailParams = new EmailParams()
      .setFrom(sender) // Remitente
      .setTo([new Recipient("reservas@clubhousepirque.cl", "Administrador")]) // Administrador
      .setSubject(`Nuevo mensaje de: ${name}`)
      .setHtml(`
        <p><strong>Nombre:</strong> ${name}</p>
        <p><strong>Correo Electrónico:</strong> ${email}</p>
        <p><strong>Asunto:</strong> ${subject}</p>
        <p><strong>Mensaje:</strong></p>
        <p>${message}</p>
      `);

    // Segundo correo: Confirmación al usuario
    const userEmailParams = new EmailParams()
      .setFrom(sender) // Remitente
      .setTo([new Recipient(email, name)]) // Usuario que llenó el formulario
      .setSubject("Confirmación: Hemos recibido tu mensaje")
      .setHtml(`
        <p>Hola ${name},</p>
        <p>Gracias por contactarte con <strong>Club House Pirque</strong>. Hemos recibido tu mensaje y nos pondremos en contacto contigo lo antes posible.</p>
        <p><strong>Detalles de tu mensaje:</strong></p>
        <p><strong>Asunto:</strong> ${subject}</p>
        <p><strong>Mensaje:</strong> ${message}</p>
        <p>Saludos,</p>
        <p><strong>Club House Pirque</strong></p>
      `);

    // Enviar ambos correos
    await Promise.all([
      mailersend.email.send(adminEmailParams),
      mailersend.email.send(userEmailParams),
    ]);

    // Responder con éxito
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
