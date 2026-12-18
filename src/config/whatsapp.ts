import { WHATSAPP_NUMBER } from './templates'

export function buildWhatsAppUrl(templateName: string, themeName?: string): string {
  const themeMessage = themeName ? `, na paleta ${themeName}` : ''
  const message = `Olá! Tenho interesse no modelo ${templateName}${themeMessage}.`

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function buildWhatsAppContactUrl(): string {
  const message = 'Olá! Gostaria de conversar sobre um projeto digital.'

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
