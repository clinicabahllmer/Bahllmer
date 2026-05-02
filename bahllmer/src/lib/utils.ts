import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const WHATSAPP_NUMBER = '558321532841'
export const WHATSAPP_URL    = `https://wa.me/${WHATSAPP_NUMBER}`

export function buildWhatsAppLink(nome: string, tratamento: string, mensagem: string) {
  const text = encodeURIComponent(
    `Olá! Sou ${nome} e gostaria de agendar uma consulta.\nTratamento: ${tratamento || 'Não especificado'}${mensagem ? `\nMensagem: ${mensagem}` : ''}`
  )
  return `${WHATSAPP_URL}?text=${text}`
}

/** Captures UTM / gclid / fbclid from URL and stores in sessionStorage */
export function captureTrackingParams() {
  if (typeof window === 'undefined') return
  const params = new URLSearchParams(window.location.search)
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid']
  keys.forEach((key) => {
    const value = params.get(key)
    if (value) sessionStorage.setItem(key, value)
  })
}

export function getTrackingParams(): Record<string, string> {
  if (typeof window === 'undefined') return {}
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid']
  return Object.fromEntries(
    keys.map((k) => [k, sessionStorage.getItem(k) ?? '']).filter(([, v]) => v)
  )
}
