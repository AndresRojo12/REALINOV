
import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const MAX_REQUEST_SIZE = 20_000;

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };

    return entities[character];
  });
}

function getString(
  value: unknown,
  maxLength: number
): string | null {
  if (typeof value !== 'string') return null;

  const normalized = value.trim();

  if (normalized.length > maxLength) return null;

  return normalized;
}

export async function POST(request: Request) {
  try {
    const contentLength = Number(
      request.headers.get('content-length') || 0
    );

    if (contentLength > MAX_REQUEST_SIZE) {
      return NextResponse.json(
        {
          success: false,
          message: 'La solicitud es demasiado grande.',
        },
        { status: 413 }
      );
    }

    const rawBody = await request.text();

    if (new TextEncoder().encode(rawBody).length > MAX_REQUEST_SIZE) {
      return NextResponse.json(
        {
          success: false,
          message: 'La solicitud es demasiado grande.',
        },
        { status: 413 }
      );
    }

    const body: unknown = JSON.parse(rawBody);

    if (
      typeof body !== 'object' ||
      body === null ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: 'Los datos enviados no son válidos.',
        },
        { status: 400 }
      );
    }

    const data = body as Record<string, unknown>;

    const name = getString(data.name, 100);
    const company = getString(data.company ?? '', 150);
    const email = getString(data.email, 254);
    const phone = getString(data.phone ?? '', 30);
    const projectType = getString(data.projectType, 100);
    const message = getString(data.message, 5000);

    if (
      !name ||
      !email ||
      !projectType ||
      !message ||
      company === null ||
      phone === null
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            'Completa los campos obligatorios y verifica la longitud de los datos.',
        },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: 'Introduce un correo electrónico válido.',
        },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY no está configurada.');

      return NextResponse.json(
        {
          success: false,
          message: 'Error de configuración del servidor.',
        },
        { status: 500 }
      );
    }

    const safeName = escapeHtml(name);
    const safeCompany = escapeHtml(company || 'No especificada');
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone || 'No especificado');
    const safeProjectType = escapeHtml(projectType);
    const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br />');

    const { error } = await resend.emails.send({
      from: 'REALINOV <noreply@realinov.co>',
      to: ['realinovbussines@gmail.com'],
      replyTo: email,
      subject: `Nueva solicitud de contacto - ${projectType}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1f2937;">
          <h2>Nueva solicitud de contacto - REALINOV</h2>
          <p><strong>Nombre:</strong> ${safeName}</p>
          <p><strong>Empresa:</strong> ${safeCompany}</p>
          <p><strong>Correo:</strong> ${safeEmail}</p>
          <p><strong>WhatsApp / Teléfono:</strong> ${safePhone}</p>
          <p><strong>Tipo de proyecto:</strong> ${safeProjectType}</p>
          <hr />
          <p><strong>Necesidad:</strong></p>
          <p>${safeMessage}</p>
        </div>
      `,
    });

    if (error) {
      console.error('Error enviando correo:', error);

      return NextResponse.json(
        {
          success: false,
          message: 'No fue posible enviar la solicitud.',
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Solicitud enviada correctamente.',
    });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        {
          success: false,
          message: 'El formato de la solicitud no es válido.',
        },
        { status: 400 }
      );
    }

    console.error('Error en API de contacto:', error);

    return NextResponse.json(
      {
        success: false,
        message: 'Ocurrió un error inesperado.',
      },
      { status: 500 }
    );
  }
}
