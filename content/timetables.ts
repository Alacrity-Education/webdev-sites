import type { Both } from '@/lib/i18n'

/** Source: https://www.favorittrans.ro/aktualis-jarataink.php and /curse-regulate.php (no date on either page). */
export const DAYS = {
  mon: { hu: 'Hétfő', ro: 'Luni' },
  tue: { hu: 'Kedd', ro: 'Marți' },
  wed: { hu: 'Szerda', ro: 'Miercuri' },
  thu: { hu: 'Csütörtök', ro: 'Joi' },
  fri: { hu: 'Péntek', ro: 'Vineri' },
  sun: { hu: 'Vasárnap', ro: 'Duminică' },
} satisfies Record<string, Both>

export type Departure = { day: keyof typeof DAYS; time: string; suspended?: boolean; phone?: string }

export const BUDAPEST = {
  name: { hu: 'Gyergyószentmiklós\u00a0– Ártánd\u00a0– Budapest', ro: 'Gheorgheni\u00a0– Borș\u00a0– Budapesta' } as Both,
  out: {
    from: { hu: 'Gyergyószentmiklósról', ro: 'Din Gheorgheni' } as Both,
    stop: { hu: 'Maros Szálloda', ro: 'Hotel Mureș' } as Both,
    departures: [
      { day: 'mon', time: '06:00', suspended: true },
      { day: 'tue', time: '18:00' },
      { day: 'fri', time: '18:00' },
      { day: 'sun', time: '18:00' },
    ] as Departure[],
  },
  back: {
    from: { hu: 'Budapestről', ro: 'Din Budapesta' } as Both,
    stop: { hu: 'Népliget', ro: 'Népliget' } as Both,
    departures: [
      { day: 'mon', time: '18:00', phone: '06-30-2577161' },
      { day: 'wed', time: '18:00', suspended: true, phone: '06-20-3905405' },
      { day: 'thu', time: '18:00', phone: '06-30-3429947' },
      { day: 'sun', time: '18:00', phone: '06-30-3429947' },
    ] as Departure[],
  },
}

const REMETE: Both = { hu: 'Remete', ro: 'Remetea' }
const GYERGYO: Both = { hu: 'Gyergyószentmiklós', ro: 'Gheorgheni' }
const CSIK: Both = { hu: 'Csíkszereda', ro: 'Miercurea Ciuc' }
const CSUTAK: Both = { hu: 'Csutakfalva', ro: 'Csutakfalva' }

export type Stop = { stop: Both; times: [string | null, string | null] }
export const CIUC = {
  name: { hu: 'Remete\u00a0– Gyergyószentmiklós\u00a0– Csíkszereda', ro: 'Remetea\u00a0– Gheorgheni\u00a0– Miercurea Ciuc' } as Both,
  out: {
    title: { hu: 'Csíkszereda felé', ro: 'Spre Miercurea Ciuc' } as Both,
    stops: [
      { stop: CSUTAK, times: [null, '6:50'] },
      { stop: REMETE, times: ['6:00', '7:00'] },
      { stop: GYERGYO, times: ['6:30', '7:30'] },
      { stop: CSIK, times: ['8:30', '9:30'] },
    ] as Stop[],
  },
  back: {
    title: { hu: 'Csíkszeredából', ro: 'Din Miercurea Ciuc' } as Both,
    stops: [
      { stop: CSIK, times: ['12:30', '13:30'] },
      { stop: GYERGYO, times: ['14:20', '15:20'] },
      { stop: REMETE, times: ['14:50', '15:50'] },
      { stop: CSUTAK, times: ['15:00', '16:00'] },
    ] as Stop[],
  },
}
