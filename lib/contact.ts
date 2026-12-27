export const CONTACT_EMAIL = 'essahafi1404@gmail.com'

export const serviceOptions = [
  { value: 'web-app', label: 'Application Web Métier' },
  { value: 'android-app', label: 'Application Mobile Android' },
  { value: 'desktop-app', label: 'Application PC / Bureau' },
  { value: 'website', label: 'Site Web Professionnel' },
  { value: 'gmao', label: 'Solution GMAO / Maintenance' },
  { value: 'supervision', label: 'Supervision Industrielle / Dashboard' },
  { value: 'medical', label: 'Gestion de Cabinet Médical' },
  { value: 'riad', label: 'Gestion de riad ou maison d’hôtes' },
  { value: 'reservation', label: 'Site web et moteur de réservation directe' },
  { value: 'hotel', label: 'Gestion Hôtelière' },
  { value: 'correction-examens', label: 'Plume – Correction d’examens' },
  { value: 'stock-prod', label: 'Gestion Production / Stock / Maintenance' },
  { value: 'custom', label: 'Autre Application Métier sur mesure' },
]

const fields = {
  fullName: 200, email: 254, phone: 40, company: 200, sector: 200,
  serviceType: 30, budgetRange: 100, message: 10000, preferredContact: 15,
  honeypot: 200,
}

type Contact = Record<keyof typeof fields, string>
type Result = { ok: true; value: Contact } | { ok: false; error: string }

export function validateContact(input: unknown): Result {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, error: 'Demande invalide.' }
  }
  const raw = input as Record<string, unknown>
  const value = {} as Contact
  for (const field of Object.keys(fields) as (keyof Contact)[]) {
    const item = raw[field] ?? ''
    if (typeof item !== 'string' || item.length > fields[field]) {
      return { ok: false, error: 'Veuillez vérifier les informations saisies.' }
    }
    value[field] = item.trim()
  }
  if (value.honeypot) return { ok: false, error: 'Veuillez vérifier le formulaire.' }
  if (!value.fullName || !value.message || !serviceOptions.some(o => o.value === value.serviceType)) {
    return { ok: false, error: 'Veuillez remplir tous les champs obligatoires (*).' }
  }
  if (!['email', 'whatsapp', 'phone'].includes(value.preferredContact)) {
    return { ok: false, error: 'Veuillez choisir un canal de contact.' }
  }
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email)
  const phoneDigits = value.phone.replace(/\D/g, '')
  const phoneValid = /^\+?[\d\s().-]+$/.test(value.phone) && phoneDigits.length >= 8 && phoneDigits.length <= 15
  if (value.preferredContact === 'email' && !emailValid) {
    return { ok: false, error: 'Renseignez une adresse email valide pour recevoir notre réponse.' }
  }
  if (value.preferredContact !== 'email' && !phoneValid) {
    return { ok: false, error: 'Renseignez un numéro de téléphone valide pour recevoir notre réponse.' }
  }
  if ((value.email && !emailValid) || (value.phone && !phoneValid)) {
    return { ok: false, error: 'Veuillez vérifier vos coordonnées.' }
  }
  return { ok: true, value }
}

type Dependencies = {
  persist: (contact: Contact, reference: string) => Promise<void>
  notify: (contact: Contact, reference: string) => Promise<boolean>
  report: (stage: 'database' | 'notification', error: unknown) => void
}

export async function submitContact(input: unknown, deps: Dependencies) {
  const validation = validateContact(input)
  if (!validation.ok) return { status: 400, body: { success: false, error: validation.error } }
  const reference = crypto.randomUUID()
  try {
    await deps.persist(validation.value, reference)
  } catch (error) {
    deps.report('database', error)
    return { status: 503, body: { success: false, error: "L’enregistrement de votre demande n’a pas pu être confirmé. Veuillez nous contacter directement par email ou WhatsApp." } }
  }
  let notified = false
  try {
    notified = await deps.notify(validation.value, reference)
    if (!notified) deps.report('notification', new Error('SMTP not configured'))
  } catch (error) {
    deps.report('notification', error)
  }
  return { status: 200, body: { success: true, reference, notified } }
}
