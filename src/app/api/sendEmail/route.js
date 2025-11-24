import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const { to, cc,subject, message, name } = await req.json();

    if (!to || !subject || !message) {
      return new Response(JSON.stringify({ error: "Champs manquants (to, subject, message)" }), { status: 400 });
    }

    // Transporteur Gmail (utilise un mot de passe d'application, pas ton vrai mot de passe)
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    // Email formaté en HTML
    const mailOptions = {
      from: `"Thaliako Lazan'androy" <${process.env.GMAIL_USER}>`,
      to,
      cc, // peut être le guest OU l’admin
      subject,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2 style="color:#6B21A8;">${subject}</h2>
          <p>${message}</p>
          <hr/>
          <p style="font-size:12px; color:#666;">
            Cet email a été envoyé automatiquement par le système de réservation 
            <b>Thaliako Lazan'androy</b>.
          </p>
        </div>
      `,
    };

    // Envoi
    await transporter.sendMail(mailOptions);

    return new Response(JSON.stringify({ success: true, message: "Email envoyé avec succès" }), { status: 200 });
  } catch (error) {
    console.error("Erreur envoi email:", error);
    return new Response(JSON.stringify({ error: "Erreur lors de l'envoi de l'email", details: error.message }), { status: 500 });
  }
}
