/** The published timetable, time by time, from copiltrans.ro/orar.html. */
export type Run = [string, string, string, string]
export type Direction = { id: string; from: string; to: string; stops: Run; week: Run[]; sunday: Run[] }

export const directions: Direction[] = [
  {
    id: 'spre-baia-mare',
    from: 'Negrești-Oaș',
    to: 'Baia Mare',
    stops: ['Negrești-Oaș', 'Orașu Nou', 'Seini', 'Baia Mare'],
    week: [
      ['6:00', '6:20', '6:35', '6:58'],
      ['9:30', '9:50', '10:05', '10:30'],
      ['13:45', '14:20', '14:35', '15:00'],
      ['16:45', '17:05', '17:20', '17:45'],
    ],
    sunday: [['16:45', '17:05', '17:20', '17:45']],
  },
  {
    id: 'spre-negresti-oas',
    from: 'Baia Mare',
    to: 'Negrești-Oaș',
    stops: ['Baia Mare', 'Seini', 'Orașu Nou', 'Negrești-Oaș'],
    week: [
      ['7:00', '7:25', '7:40', '8:00'],
      ['12:30', '12:55', '13:10', '13:30'],
      ['15:30', '15:55', '16:10', '16:30'],
      ['20:00', '20:25', '20:40', '21:00'],
    ],
    sunday: [['20:00', '20:25', '20:40', '21:00']],
  },
]
