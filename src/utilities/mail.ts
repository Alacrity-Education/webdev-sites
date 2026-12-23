import type { Contact, Model } from '@/types'

/** The text of a request for an offer, with the chosen model filled in. */
export const offerText = ({ offer }: Contact, model?: Model) =>
  offer.lines.map((l, i) => (i === 0 && model ? `${l} ${model.name}` : `${l} `)).join('\r\n')

/** Opens the visitor's e-mail program with the request already written. Nothing is sent from this site. */
export const offerMail = (c: Contact, model?: Model) =>
  `mailto:${c.email}?subject=${encodeURIComponent(model ? `Cerere de ofertă: ${model.name}` : 'Cerere de ofertă')}&body=${encodeURIComponent(offerText(c, model))}`
