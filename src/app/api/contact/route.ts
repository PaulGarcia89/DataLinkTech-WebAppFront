import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { contact } from "@/lib/content";

const contactSchema = z.object({
  name: z.string().min(1, "El nombre es obligatorio").max(100),
  email: z.string().email("Correo electrónico inválido").max(200),
  company: z.string().max(150).optional(),
  service: z.string().min(1, "Selecciona una opción"),
  message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres").max(5000),
  _gotcha: z.string().optional(), // honeypot
});

async function sendEmail(data: z.infer<typeof contactSchema>) {
  const email = process.env.CONTACT_EMAIL?.trim() || contact.email;
  const messageText = `Nombre: ${data.name}\nCorreo: ${data.email}\nEmpresa: ${data.company || "—"}\nInterés: ${data.service}\n\n${data.message}`;

  // En un entorno real, aquí usarías un servicio de email como:
  // - Resend (recomendado para Vercel)
  // - Nodemailer con SMTP
  // - SendGrid, Mailgun, etc.
  //
  // Por ahora, devolvemos éxito simulado para que el flujo funcione.
  // Para producción, descomenta y configura tu proveedor de email:
  //
  // import { Resend } from 'resend';
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({
  //   from: 'DataLink Tech Corp <noreply@datalinkcorporation.com>',
  //   to: [email],
  //   subject: `Consulta web: ${data.service}`,
  //   text: messageText,
  //   replyTo: data.email,
  // });

  console.log("[Contact API] Email would be sent to:", email);
  console.log("[Contact API] Form data:", data);
  console.log("[Contact API] Message:", messageText);
  return { ok: true };
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    // Convert FormData to object
    const rawData: Record<string, string> = {};
    for (const [key, value] of formData.entries()) {
      rawData[key] = value.toString();
    }

    // Honeypot check
    if (rawData._gotcha) {
      console.log("[Contact API] Honeypot triggered, ignoring submission");
      return NextResponse.json({ ok: true }); // Silently succeed to not reveal honeypot
    }

    // Validate with Zod
    const parseResult = contactSchema.safeParse(rawData);
    if (!parseResult.success) {
      const errors = parseResult.error.flatten().fieldErrors;
      return NextResponse.json(
        { ok: false, errors, message: "Datos de formulario inválidos" },
        { status: 400 }
      );
    }

    // Send email
    await sendEmail(parseResult.data);

    return NextResponse.json({ ok: true, message: "Consulta enviada correctamente" });
  } catch (error) {
    console.error("[Contact API] Error:", error);
    return NextResponse.json(
      { ok: false, message: "Error interno del servidor" },
      { status: 500 }
    );
  }
}