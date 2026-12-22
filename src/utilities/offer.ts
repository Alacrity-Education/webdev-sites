/** The company takes requests by e-mail, so offer buttons open a message with the questions already written. */
export const EMAIL = 'office@railingdesign.ro'

export const offerHref = (product?: { name: string; code: string; url?: string }) => {
  const lines = product
    ? ['Bună ziua,', '', 'Doresc o ofertă pentru:', `- Produs: ${product.name}`, `- Cod produs: ${product.code}`, '- Cantitate:', '- Livrare în localitatea:', '', 'Nume și telefon:', '']
    : ['Bună ziua,', '', 'Doresc o ofertă pentru o balustradă:', '- Unde se montează (scară, balcon, terasă, altceva):', '- La interior sau la exterior:', '- Lungimea aproximativă, în metri:', '- Prindere pe pardoseală sau laterală:', '- Sticlă, montanți sau cabluri:', '- Localitatea:', '- Atașez un plan sau fotografii: da / nu', '', 'Nume și telefon:', '']
  const q = (s: string) => encodeURIComponent(s)
  return `mailto:${EMAIL}?subject=${q(product ? `Cerere de ofertă: ${product.name}` : 'Cerere de ofertă')}&body=${q(lines.join('\r\n'))}`
}
