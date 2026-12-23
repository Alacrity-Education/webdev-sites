/**
 * Timetables transcribed from the pictures on mcdaniels.ro/program.html.
 * `*` after a time: printed bold there, meaning the run goes via Foieni – Urziceni – Carei.
 */
export type Direction = { from: string; to: string; times: string[]; note?: string }
/** `year`: only for the pictures whose upload date is known (January 2022). */
export type Table = { days: string; year?: 2022; directions: [Direction, Direction]; notes?: string[] }
export type Line = { id: string; name: string; days: string; tables: Table[]; note?: string }

const LOOP = '* Cursa merge pe traseul Foieni – Urziceni – Carei.'

export const lines: Line[] = [
  {
    id: 'satu-mare-carei-tasnad',
    name: 'Satu Mare – Carei – Tășnad',
    days: 'luni–duminică',
    tables: [
      {
        days: 'Luni–duminică, spre Tășnad',
        year: 2022,
        directions: [
          { from: 'Satu Mare', to: 'Tășnad', times: ['06:30', '07:30', '08:30', '09:30', '10:30', '11:30', '12:30', '13:30', '14:30', '15:30', '16:30', '17:30', '18:30', '19:30', '20:30'], note: 'Cursa de la 20:30 circulă doar până la Carei.' },
          { from: 'Carei', to: 'Tășnad', times: ['06:00', '07:05', '08:15', '09:15', '10:15', '11:15', '12:15', '13:15', '14:15', '15:15', '16:15', '17:15', '18:15', '19:15', '20:15'] },
        ],
      },
      {
        days: 'Luni–duminică, spre Satu Mare',
        year: 2022,
        directions: [
          { from: 'Tășnad', to: 'Satu Mare', times: ['06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'] },
          { from: 'Carei', to: 'Satu Mare', times: ['06:40', '07:40', '08:40', '09:40', '10:40', '11:40', '12:40', '13:40', '14:40', '15:40', '16:40', '17:40', '18:40', '19:40', '20:40'] },
        ],
      },
    ],
  },
  {
    id: 'carei-urziceni',
    name: 'Carei – Urziceni – Urziceni Pădure',
    days: 'luni–vineri; Urziceni Pădure doar luni și vineri',
    note: 'Spre Urziceni Pădure, cursele circulă doar lunea și vinerea. Sâmbăta și duminica nu circulă.',
    tables: [
      {
        days: 'Luni–vineri, Urziceni',
        year: 2022,
        directions: [
          { from: 'Carei', to: 'Urziceni', times: ['06:10*', '07:20', '08:25', '12:30', '15:30', '16:30*'] },
          { from: 'Urziceni', to: 'Carei', times: ['06:30*', '07:30', '08:40', '12:50', '15:50', '16:50*'] },
        ],
        notes: [LOOP, 'Lunea și vinerea, cursa de la 07:20 pleacă din Carei la 07:05 și se întoarce la 07:20 din Urziceni Pădure.'],
      },
      {
        days: 'Luni și vineri, Urziceni Pădure',
        year: 2022,
        directions: [
          { from: 'Carei', to: 'Urziceni Pădure', times: ['07:05*', '12:30'] },
          { from: 'Urziceni Pădure', to: 'Carei', times: ['07:20*', '12:45'] },
        ],
        notes: [LOOP],
      },
    ],
  },
  {
    id: 'carei-foieni',
    name: 'Carei – Foieni',
    days: 'luni–vineri',
    note: 'Sâmbăta și duminica nu circulă.',
    tables: [
      {
        days: 'Luni–vineri',
        directions: [
          { from: 'Carei', to: 'Foieni', times: ['06:10*', '07:55', '12:00', '15:00', '16:30*'] },
          { from: 'Foieni', to: 'Carei', times: ['06:20*', '08:10', '12:15', '15:20', '16:40*'] },
        ],
        notes: [LOOP],
      },
    ],
  },
  {
    id: 'carei-berveni',
    name: 'Carei – Berveni',
    days: 'luni–sâmbătă',
    note: 'Pentru duminică, întrebați la telefon.',
    tables: [
      {
        days: 'Luni–vineri',
        directions: [
          { from: 'Carei', to: 'Berveni', times: ['05:40', '06:45', '07:45', '08:45', '09:45', '10:45', '12:15', '13:15', '14:15', '15:15', '16:15', '17:15', '18:15'] },
          { from: 'Berveni', to: 'Carei', times: ['06:00', '07:15', '08:15', '09:15', '10:15', '11:15', '12:45', '13:45', '14:45', '15:45', '16:45', '17:45', '18:45'] },
        ],
      },
      {
        days: 'Sâmbătă',
        directions: [
          { from: 'Carei', to: 'Berveni', times: ['07:45', '09:45', '12:15', '14:15', '16:15'] },
          { from: 'Berveni', to: 'Carei', times: ['08:15', '10:15', '12:45', '14:45', '16:45'] },
        ],
      },
    ],
  },
  {
    id: 'tasnad-sacaseni',
    name: 'Tășnad – Sărăuad – Săcășeni – Chegea',
    days: 'luni–duminică',
    note: 'Pentru orele din Sărăuad și Chegea și pentru cursele de sâmbătă și duminică, întrebați la telefon.',
    tables: [
      {
        days: 'Luni–duminică, Tășnad și Săcășeni',
        directions: [
          { from: 'Tășnad', to: 'Săcășeni', times: ['05:30', '06:20', '07:30', '15:40', '16:40', '17:40'] },
          { from: 'Săcășeni', to: 'Tășnad', times: ['05:40', '06:40', '07:40', '15:50', '16:50', '17:50'] },
        ],
      },
      {
        days: 'Sâmbătă și duminică, Satu Mare și Săcășeni',
        year: 2022,
        directions: [
          { from: 'Satu Mare', to: 'Săcășeni', times: ['06:30', '14:30', '15:30', '16:30'] },
          { from: 'Săcășeni', to: 'Satu Mare', times: ['05:40', '06:40', '07:40', '15:50', '16:50', '17:50'] },
        ],
      },
    ],
  },
]
