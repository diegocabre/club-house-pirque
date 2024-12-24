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

    // Validar y asegurar que el asunto sea válido
    const validSubjects = ["Reserva", "Información", "Otro"];
    const finalSubject = validSubjects.includes(subject) ? subject : "Otro";

    // Configurar remitente y destinatarios
    const sender = new Sender("reservas@clubhousepirque.cl", "Club House Pirque");

    // Primer correo: Para el administrador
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

    // Segundo correo: Confirmación al usuario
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

    // Enviar correo al administrador
    console.log("Enviando correo al administrador:", adminEmailParams);
    const adminResponse = await mailersend.email.send(adminEmailParams);
    console.log("Respuesta del correo al administrador:", adminResponse);

    // Enviar correo al usuario
    console.log("Enviando correo al usuario:", userEmailParams);
    const userResponse = await mailersend.email.send(userEmailParams);
    console.log("Respuesta del correo al usuario:", userResponse);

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

