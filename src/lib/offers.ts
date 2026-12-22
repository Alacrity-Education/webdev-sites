import type { SpecialOffer } from '@/types'
import { formatDate } from './dates'

export type OfferState = { state: 'upcoming' | 'running' | 'ended'; label: string; note: string }

const SEATS = 'Sunați ca să aflați dacă mai sunt locuri.'

/** Where an offer stands on the day `today` (YYYY-MM-DD, in Romania). Null: the day is not known yet. */
export const offerState = (o: Pick<SpecialOffer, 'from' | 'to' | 'fixed' | 'due'>, today: string | null): OfferState | null => {
  if (!today) return null
  if (today > o.to) return { state: 'ended', label: 'Încheiată', note: 'Perioada acestei oferte a trecut. Sunați pentru ofertele noi.' }
  if (today >= o.from) {
    const label = o.fixed ? 'În desfășurare' : today === o.to ? 'Ultima zi a perioadei' : 'În perioada ofertei'
    const last = !o.fixed && today === o.to ? 'Perioada publicată se încheie azi. ' : ''
    return { state: 'running', label, note: o.fixed ? 'Sejurul a început.' : last + SEATS }
  }
  const late = o.due && today > o.due ? `Termenul publicat pentru plata integrală, ${formatDate(o.due)}, a trecut. ` : ''
  return { state: 'upcoming', label: `Începe pe ${formatDate(o.from)}`, note: late + SEATS }
}
