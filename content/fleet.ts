import type { Both } from '@/lib/i18n'

/** Source: https://www.favorittrans.ro/jarmupark.php and /parc-auto.php. Largest first. */
export type Vehicle = { id: string; name: string; min: number; max?: number; seats: Both; photos: number[]; extra?: number[] }

const seats = (n: string, de = true): Both => ({ hu: `${n} férőhely`, ro: de ? `${n} de locuri` : `${n} locuri` })

export const FLEET: Vehicle[] = [
  { id: 'mercedes-tourismo', name: 'Mercedes Tourismo', min: 50, seats: seats('50'), photos: [2, 1, 3, 4, 5, 6], extra: [7, 8] },
  { id: 'man', name: 'MAN', min: 49, seats: seats('49'), photos: [15, 16] },
  { id: 'bmc-probus', name: 'BMC ProBus', min: 35, seats: seats('35'), photos: [13, 14] },
  { id: 'iveco-daily', name: 'Iveco Daily', min: 19, seats: seats('19', false), photos: [9, 10, 11, 12] },
  { id: 'iveco', name: 'Iveco', min: 16, max: 20, seats: seats('16–20'), photos: [17, 18] },
]

export const EQUIPMENT: Both<string[]> = {
  hu: ['légkondicionálás', 'sztereó Hi-Fi CD-berendezés', 'TV és DVD-lejátszó', 'WC', 'széthúzható és dönthető ülések'],
  ro: ['aer condiționat', 'sistem stereo Hi-Fi cu CD player', 'TV cu DVD player integrat', 'WC', 'scaune rabatabile și extensibile'],
}
