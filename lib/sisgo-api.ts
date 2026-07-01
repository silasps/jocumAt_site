const SISGO_BASE = process.env.NEXT_PUBLIC_SISGO_URL ?? 'https://sisgo.app'
const BASE_SLUG = process.env.NEXT_PUBLIC_BASE_SLUG ?? 'jocumpr'

export type BaseInfo = {
  name: string
  slug: string
  city: string | null
  state: string | null
  email: string | null
  phone: string | null
  website: string | null
  logo_url: string | null
}

export type School = {
  name: string
  acronym: string | null
  slug: string | null
  school_type: string
  subtitle: string | null
  hero_image_url: string | null
}

export type Event = {
  id: string
  class_name: string
  starts_at: string
  ends_at: string | null
  school_name: string
  school_acronym: string | null
  school_slug: string | null
  school_type: string
  hero_image_url: string | null
}

async function safeFetch<T>(url: string, revalidate: number): Promise<T | null> {
  try {
    const res = await fetch(url, { next: { revalidate } })
    if (!res.ok) return null
    return res.json() as Promise<T>
  } catch {
    return null
  }
}

export function fetchBaseInfo(): Promise<BaseInfo | null> {
  return safeFetch<BaseInfo>(`${SISGO_BASE}/api/public/${BASE_SLUG}/info`, 300)
}

export function fetchSchools(): Promise<School[] | null> {
  return safeFetch<School[]>(`${SISGO_BASE}/api/public/${BASE_SLUG}/schools`, 300)
}

export function fetchEvents(): Promise<Event[] | null> {
  return safeFetch<Event[]>(`${SISGO_BASE}/api/public/${BASE_SLUG}/events`, 60)
}

export function schoolTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    eted: 'ETED',
    segundo_nivel: '2º Nível',
    udn: 'UDN',
    seminario: 'Seminário',
    curso_online: 'Curso Online',
    voluntariado: 'Voluntariado',
  }
  return labels[type] ?? type.toUpperCase()
}

export function formatDate(iso: string, locale = 'pt-BR'): string {
  return new Date(iso + 'T12:00:00').toLocaleDateString(locale, {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

export function daysUntil(iso: string): number {
  const target = new Date(iso + 'T12:00:00')
  const now = new Date()
  return Math.max(0, Math.ceil((target.getTime() - now.getTime()) / 86400000))
}
