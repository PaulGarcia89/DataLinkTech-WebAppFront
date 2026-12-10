import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const leadMagnetSchema = z.object({
  name: z.string().min(1, "El nombre es obligatorio").max(100),
  email: z.string().email("Correo electrónico inválido").max(200),
  company: z.string().max(150).optional(),
  _gotcha: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Honeypot check
    if (body._gotcha) {
      console.log("[LeadMagnet API] Honeypot triggered");
      return NextResponse.json({ ok: true });
    }

    // Validate with Zod
    const parseResult = leadMagnetSchema.safeParse(body);
    if (!parseResult.success) {
      const errors = parseResult.error.flatten().fieldErrors;
      return NextResponse.json(
        { ok: false, errors, message: "Datos inválidos" },
        { status: 400 }
      );
    }

    const { name, email, company } = parseResult.data;

    // En producción, aquí integrarías con:
    // - Resend/SendGrid/Mailgun para enviar email con el PDF adjunto
    // - CRM (HubSpot, Pipedrive, etc.) para crear lead
    // - Base de datos para tracking

    console.log("[LeadMagnet API] New lead:", { name, email, company });

    // Simular envío de email
    // await sendLeadMagnetEmail(email, name);

    return NextResponse.json({
      ok: true,
      message: "Checklist enviado correctamente",
    });
  } catch (error) {
    console.error("[LeadMagnet API] Error:", error);
    return NextResponse.json(
      { ok: false, message: "Error interno del servidor" },
      { status: 500 }
    );
  }
}