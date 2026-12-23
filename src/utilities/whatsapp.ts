/** A WhatsApp link with the message already written. The visitor sends it. */
export const whatsapp = (number: string, text: string) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`
