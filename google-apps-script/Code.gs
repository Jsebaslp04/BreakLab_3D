/**
 * =========================================================================
 * GOOGLE APPS SCRIPT - SISTEMA DE ENVÍO AUTOMÁTICO DUAL BREAKLAB
 * =========================================================================
 * 
 * Este script se aloja en tu cuenta de Google (breaklab.colombia@gmail.com)
 * en script.google.com y realiza dos envíos automáticos cada vez que alguien
 * envía el formulario de contacto en la web:
 * 
 * 1. Envía la notificación con todos los datos a: breaklab.colombia@gmail.com
 * 2. Envía un correo de confirmación y bienvenida al cliente: (data.email)
 * 3. Incluye en ambos la constancia legal de consentimiento (Ley 1581 de 2012).
 * 
 * CUOTA GRATUITA: 100 correos al día directamente desde tu Gmail, sin costos.
 */

const CORREO_OFICIAL_BREAKLAB = "breaklab.colombia@gmail.com";
const WHATSAPP_OFICIAL = "+57 320 873 8961";
const DIRECCION_OFICIAL = "Calle 86a #111 a 49, Bogotá";

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: "ok",
    mensaje: "Servicio de correos BreakLab activo y listo para recibir solicitudes."
  })).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const rawData = e.postData ? e.postData.contents : null;
    if (!rawData) {
      return ContentService.createTextOutput(JSON.stringify({
        status: "error",
        message: "No se recibieron datos en la solicitud"
      })).setMimeType(ContentService.MimeType.JSON);
    }

    const data = JSON.parse(rawData);

    const nombre = data.nombre || "Cliente";
    const email = data.email || "";
    const telefono = data.telefono || "No especificado";
    const ocasion = data.ocasion || "General";
    const mensaje = (data.mensaje || "Sin mensaje").replace(/\n/g, "<br>");
    const fecha = data.fecha_consentimiento || new Date().toLocaleString("es-CO", { timeZone: "America/Bogota" });

    // =========================================================================
    // 1. CORREO A BREAKLAB (Notificación del nuevo cliente y pedido)
    // =========================================================================
    const htmlBreakLab = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #f1c7d2; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.05);">
        <div style="background: linear-gradient(135deg, #b45369 0%, #8b3a4c 100%); padding: 24px; text-align: center; color: #ffffff;">
          <h1 style="margin: 0; font-size: 24px; letter-spacing: 1px;">BreakLab ✨</h1>
          <p style="margin: 6px 0 0 0; font-size: 14px; opacity: 0.95;">Nueva solicitud de cotización recibida desde el sitio web</p>
        </div>

        <div style="padding: 24px; color: #333333; line-height: 1.6;">
          <h2 style="color: #8b3a4c; font-size: 18px; margin-top: 0; border-bottom: 2px solid #f9e2e7; padding-bottom: 8px;">
            👤 Datos del Cliente
          </h2>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="padding: 8px 0; color: #666; font-weight: bold; width: 35%;">Nombre:</td>
              <td style="padding: 8px 0; color: #111;"><strong>${nombre}</strong></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666; font-weight: bold;">Correo:</td>
              <td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #b45369; text-decoration: none;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666; font-weight: bold;">WhatsApp / Teléfono:</td>
              <td style="padding: 8px 0;"><a href="https://wa.me/57${telefono.replace(/\D/g, '')}" style="color: #25D366; font-weight: bold; text-decoration: none;">📱 ${telefono}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666; font-weight: bold;">Ocasión:</td>
              <td style="padding: 8px 0; color: #111;">${ocasion}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666; font-weight: bold;">Fecha y hora:</td>
              <td style="padding: 8px 0; color: #555;">${fecha}</td>
            </tr>
          </table>

          <h2 style="color: #8b3a4c; font-size: 18px; border-bottom: 2px solid #f9e2e7; padding-bottom: 8px;">
            📝 Mensaje / Idea del Regalo
          </h2>
          <div style="background-color: #fff9fa; border-left: 4px solid #b45369; padding: 14px 18px; border-radius: 6px; margin-bottom: 24px; color: #222;">
            ${mensaje}
          </div>

          <div style="background-color: #f7f9fa; border: 1px solid #e1e8ed; border-radius: 8px; padding: 14px; margin-top: 20px; font-size: 12px; color: #555;">
            <p style="margin: 0 0 6px 0; font-weight: bold; color: #2e5984;">
              ⚖️ Constancia Legal de Consentimiento (Ley 1581 de 2012 - Colombia)
            </p>
            <p style="margin: 0; line-height: 1.4;">
              El usuario <strong>${nombre}</strong> (${email}) marcó la casilla de consentimiento y autorizó de manera libre y voluntaria el tratamiento de sus datos personales para fines de cotización y servicio al cliente de BreakLab.
            </p>
          </div>
        </div>

        <div style="background-color: #fbf5f7; padding: 14px; text-align: center; font-size: 12px; color: #888;">
          BreakLab • Detalles y Regalos con Amor • Bogotá, Colombia
        </div>
      </div>
    `;

    MailApp.sendEmail({
      to: CORREO_OFICIAL_BREAKLAB,
      replyTo: email,
      subject: `✨ Nueva Cotización de ${nombre} (${ocasion}) - BreakLab`,
      htmlBody: htmlBreakLab
    });

    // =========================================================================
    // 2. CORREO AL CLIENTE (Confirmación automática y constancia de solicitud)
    // =========================================================================
    if (email && email.includes("@")) {
      const htmlCliente = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #f1c7d2; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.05);">
          <div style="background: linear-gradient(135deg, #b45369 0%, #8b3a4c 100%); padding: 26px; text-align: center; color: #ffffff;">
            <h1 style="margin: 0; font-size: 26px; letter-spacing: 1px;">¡Hola ${nombre}! ✨</h1>
            <p style="margin: 6px 0 0 0; font-size: 15px; opacity: 0.95;">Recibimos tu solicitud en <strong>BreakLab</strong> con mucho amor 💕</p>
          </div>

          <div style="padding: 24px; color: #333333; line-height: 1.6;">
            <p style="font-size: 15px; margin-top: 0;">
              ¡Muchas gracias por escribirnos! Tu propuesta ya está en manos de nuestro equipo creativo. Estamos revisando los detalles para ayudarte a sorprender a esa persona especial y nos comunicaremos contigo a la mayor brevedad (generalmente en menos de 2 horas).
            </p>

            <div style="background-color: #fdf5f7; border: 1px solid #f3d4dc; border-radius: 10px; padding: 18px; margin: 20px 0;">
              <h3 style="margin: 0 0 12px 0; color: #8b3a4c; font-size: 16px;">
                📋 Resumen de tu solicitud:
              </h3>
              <ul style="margin: 0; padding-left: 20px; color: #444; font-size: 14px;">
                <li style="margin-bottom: 6px;"><strong>Ocasión:</strong> ${ocasion}</li>
                <li style="margin-bottom: 6px;"><strong>Teléfono de contacto:</strong> ${telefono}</li>
                <li style="margin-bottom: 6px;"><strong>Fecha del registro:</strong> ${fecha}</li>
              </ul>
              <div style="margin-top: 12px; padding-top: 10px; border-top: 1px dashed #e7bac5; font-size: 13px; color: #555;">
                <strong>Detalles compartidos:</strong><br>
                <em>"${mensaje}"</em>
              </div>
            </div>

            <div style="background-color: #fff8e6; border-left: 4px solid #f1a93b; padding: 12px 16px; border-radius: 6px; margin: 20px 0; font-size: 13px; color: #6d4b00;">
              <strong>⚠️ Canal Oficial y Seguridad:</strong><br>
              Nuestro <strong>único número oficial de contacto y WhatsApp</strong> es: <strong>${WHATSAPP_OFICIAL}</strong>.<br>
              Por tu seguridad, <em>nunca consignes ni transfieras dinero</em> antes de coordinar y confirmar la orden de tu pedido con nosotros.
            </div>

            <div style="text-align: center; margin: 25px 0 15px 0;">
              <a href="https://wa.me/573208738961?text=${encodeURIComponent('¡Hola BreakLab! Envié mi cotización para ' + ocasion + ' y deseo agilizar mi pedido.')}" 
                 style="background-color: #25D366; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 25px; font-weight: bold; font-size: 14px; display: inline-block;">
                💬 Chatear por WhatsApp directo (+57 320 873 8961)
              </a>
            </div>

            <div style="background-color: #f7f9fa; border: 1px solid #e1e8ed; border-radius: 8px; padding: 14px; margin-top: 25px; font-size: 11.5px; color: #555;">
              <p style="margin: 0 0 6px 0; font-weight: bold; color: #2e5984;">
                ⚖️ Copia de Consentimiento de Datos (Ley 1581 de 2012 de Colombia - Habeas Data)
              </p>
              <p style="margin: 0; line-height: 1.4;">
                De acuerdo con la legislación colombiana sobre protección de datos personales, te confirmamos que aceptaste voluntariamente el tratamiento de tu nombre, correo y teléfono exclusivamente para coordinar y atender esta solicitud con BreakLab. Tienes derecho a conocer, rectificar o solicitar la supresión de tus datos en cualquier momento respondiendo a este correo o escribiéndonos a <strong>${CORREO_OFICIAL_BREAKLAB}</strong>.
              </p>
            </div>
          </div>

          <div style="background-color: #fbf5f7; padding: 16px; text-align: center; font-size: 12px; color: #777;">
            <strong>BreakLab - Creando Momentos Mágicos</strong><br>
            📍 ${DIRECCION_OFICIAL}<br>
            📧 ${CORREO_OFICIAL_BREAKLAB} • 📱 ${WHATSAPP_OFICIAL}
          </div>
        </div>
      `;

      MailApp.sendEmail({
        to: email,
        replyTo: CORREO_OFICIAL_BREAKLAB,
        subject: `✨ ¡Recibimos tu solicitud en BreakLab! - ${nombre}`,
        htmlBody: htmlCliente
      });
    }

    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "Correos enviados exitosamente (a BreakLab y al cliente)"
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

