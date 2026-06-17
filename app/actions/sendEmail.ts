'use server'

import nodemailer from 'nodemailer'

export async function sendEmail(formData: FormData) {
  const name = String(formData.get('name') ?? '').trim()
  const senderEmail = String(formData.get('email') ?? '').trim()
  const subject = String(formData.get('subject') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  if (!name || !senderEmail || !subject || !message) {
    return { success: false, error: 'Tous les champs sont obligatoires.' }
  }

  if (!senderEmail.includes('@') || !senderEmail.includes('.')) {
    return { success: false, error: 'Adresse email invalide.' }
  }

  const smtpConfigured = process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS

  if (!smtpConfigured) {
    return {
      success: false,
      error:
        "La configuration SMTP n'est pas encore définie. Configurez SMTP_HOST, SMTP_USER et SMTP_PASS dans votre fichier .env.local.",
    }
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  try {
    await transporter.sendMail({
      from: `"${name}" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_EMAIL ?? 'neochef.fe@gmail.com',
      replyTo: senderEmail,
      subject: `[Contact Néo Chef.fe] ${subject}`,
      text: `Nom : ${name}\nEmail : ${senderEmail}\n\n${message}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px">
          <h2 style="color:#24382F;margin:0 0 16px">Nouveau message — Néo Chef.fe Sénégal</h2>
          <table style="width:100%;border-collapse:collapse;margin-bottom:16px">
            <tr><td style="padding:6px 0;color:#555C50;font-size:14px;width:80px">Nom</td><td style="padding:6px 0;font-weight:600;color:#20251F">${name}</td></tr>
            <tr><td style="padding:6px 0;color:#555C50;font-size:14px">Email</td><td style="padding:6px 0"><a href="mailto:${senderEmail}" style="color:#A9823A">${senderEmail}</a></td></tr>
            <tr><td style="padding:6px 0;color:#555C50;font-size:14px">Sujet</td><td style="padding:6px 0;color:#20251F">${subject}</td></tr>
          </table>
          <hr style="border:none;border-top:1px solid #ECE6DA;margin:16px 0"/>
          <p style="white-space:pre-wrap;color:#20251F;line-height:1.6">${message}</p>
        </div>
      `,
    })
    return { success: true }
  } catch (err) {
    console.error('[sendEmail]', err)
    return { success: false, error: "Erreur lors de l'envoi. Veuillez réessayer." }
  }
}
