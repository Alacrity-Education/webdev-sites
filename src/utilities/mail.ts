import type { Contact } from '@/types'

/** An e-mail to the company with the subject and the questions already written. */
export const offerMail = (c: Contact, material?: string) => {
  const body = [`Material: ${material ?? ''}`, 'Cantitate:', 'Telefonul dumneavoastră:'].join('\r\n')
  return `mailto:${c.emails[0]}?subject=${encodeURIComponent('Cerere de ofertă' + (material ? `: ${material}` : ''))}&body=${encodeURIComponent(body)}`
}
