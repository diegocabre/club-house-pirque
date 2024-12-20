import { NextResponse } from "next/server";
import { MailerSend, EmailParams, Sender, Recipient } from "mailersend";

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

    const mailerSend = new MailerSend({
      apiKey: process.env.MAILERSEND_API_KEY || "",
    });

    const sentFrom = new Sender("reservas@clubhousepirque.cl", "Club House Pirque");
    const recipients = [new Recipient(email, name)];

    const emailParams = new EmailParams()
      .setFrom(sentFrom)
      .setTo(recipients)
      .setSubject("Gracias por suscribirte a Club House Pirque")
      .setHtml("<strong>¡Gracias por suscribirte a nuestro boletín!</strong>")
      .setText("¡Gracias por suscribirte a nuestro boletín!");

    await mailerSend.email.send(emailParams);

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
