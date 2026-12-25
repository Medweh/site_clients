import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import nodemailer from 'nodemailer'
import { submitContact } from '@/lib/contact'

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[char] || char))
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ success: false, error: 'Demande invalide.' }, { status: 400 })
  }

  const result = await submitContact(body, {
    persist: async (contact, reference) => {
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL || '',
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
      )
      // Do not request a SELECT: the public role can insert leads but cannot read them.
      const { error } = await supabase.from('leads').insert({
        id: reference,
        full_name: contact.fullName,
        phone: contact.phone || null,
        email: contact.email || null,
        company: contact.company || null,
        sector: contact.sector || null,
        service_type: contact.serviceType,
        budget_range: contact.budgetRange || null,
        message: contact.message,
        preferred_contact: contact.preferredContact,
        status: 'new',
      })
      if (error) throw error
    },
    notify: async (contact, reference) => {
      const mailHost = process.env.EMAIL_HOST
      const mailUser = process.env.EMAIL_USER
      const mailPass = process.env.EMAIL_PASS
      const mailTo = process.env.EMAIL_TO || 'essahafi1404@gmail.com'
      if (!mailHost || !mailUser || !mailPass) return false
      const port = Number(process.env.EMAIL_PORT || '465')
      const transporter = nodemailer.createTransport({
        host: mailHost,
        port,
        secure: port === 465,
        auth: { user: mailUser, pass: mailPass },
        connectionTimeout: 8000,
        greetingTimeout: 5000,
        socketTimeout: 8000,
      })
      const details = [
        ['Référence', reference],
        ['Nom Complet', contact.fullName],
        ['Email', contact.email],
        ['Téléphone', contact.phone],
        ['Entreprise', contact.company],
        ['Secteur', contact.sector],
        ['Service demandé', contact.serviceType],
        ['Budget estimé', contact.budgetRange],
        ['Contact préféré', contact.preferredContact],
      ]
      const rows = details.map(([label, value]) =>
        `<tr><td style="padding:8px 0;font-weight:bold;color:#4a5568;width:150px">${escapeHtml(label)} :</td><td style="padding:8px 0;color:#2d3748">${escapeHtml(value || 'Non renseigné')}</td></tr>`
      ).join('')
      const replyLinks = [
        contact.phone ? `<a href="https://wa.me/${contact.phone.replace(/\D/g, '')}" style="color:#25D366;font-weight:bold">Répondre sur WhatsApp</a>` : '',
        contact.email ? `<a href="mailto:${escapeHtml(contact.email)}" style="color:#6366f1;font-weight:bold">Répondre par Email</a>` : '',
      ].filter(Boolean).join(' &nbsp; ')
      await transporter.sendMail({
        from: `"DigitalService Alerts" <${mailUser}>`,
        to: mailTo,
        subject: `[Nouveau Lead] ${contact.fullName.replace(/[\r\n]+/g, ' ')} - ${contact.serviceType}`,
        html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:20px;border:1px solid #e2e8f0;border-radius:10px"><h2 style="color:#6366f1">Nouvelle demande de projet - DigitalService</h2><p>Une nouvelle demande a été enregistrée dans votre espace d'administration.</p><table style="width:100%;border-collapse:collapse">${rows}</table><div style="margin-top:25px;padding:15px;background-color:#f7fafc;border-left:4px solid #6366f1"><strong>Message :</strong><p style="white-space:pre-wrap">${escapeHtml(contact.message)}</p></div><div style="margin-top:30px;text-align:center">${replyLinks}</div></div>`,
      })
      return true
    },
    report: (stage, error) => {
      // Keep request content and credentials out of logs and API errors.
      const code = typeof error === 'object' && error && 'code' in error ? String(error.code) : 'unknown'
      console.error(`Contact ${stage} failure: ${code}`)
    },
  })
  return NextResponse.json(result.body, { status: result.status })
}
