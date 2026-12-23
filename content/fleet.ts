/** The vehicle list of minden-s.ro (Romanian page, 2024). Payload in kg, volume in m³, load space in metres. */
export type Vehicle = { type: string; plate: string; kg: number; parts?: [number, number]; m3: number; l: [number] | [number, number]; w: number; h: number }
export type GroupId = 'semiremorca' | 'tandem' | 'camion-mare' | 'camion' | 'utilitara'
export type Group = { id: GroupId; shape: 'semi' | 'tandem' | 'truck' | 'van'; drawn: string; vehicles: Vehicle[] }

const v = (type: string, plate: string, kg: number, m3: number, l: Vehicle['l'], w: number, h: number, parts?: [number, number]): Vehicle =>
  ({ type, plate, kg, m3, l, w, h, parts })

export const fleet: Group[] = [
  {
    id: 'semiremorca', shape: 'semi', drawn: 'HR-54-MIN',
    vehicles: [
      v('MAN TGX / Schmitz Mega', 'HR-11-MIN / B-129-MON', 24000, 100, [13.6], 2.5, 3),
      v('Volvo E6 / Krone Mega', 'HR-23-MON / HR-10-JTJ', 24000, 102, [13.6], 2.5, 3),
      v('Volvo FH EEV / Schmitz Mega', 'HR-54-MON / HR-62-MON', 24000, 102, [13.6], 2.5, 3),
      v('Volvo EEV / Schmitz Mega', 'HR-54-MIN / HR-08-ZDS', 24000, 100, [13.6], 2.5, 3),
      v('MAN / Schmitz', 'HR-77-BEA / HR-03-BTR', 24000, 100, [13.6], 2.5, 3),
      v('Volvo FH 460 / Kögel Mega', 'HR-48-MIN / HR-07-DJI', 24000, 102, [13.6], 2.5, 3),
      v('MAN TGA', 'HR-08-MON', 24000, 100, [13.6], 2.5, 3),
    ],
  },
  {
    id: 'tandem', shape: 'tandem', drawn: 'HR-11-MON',
    vehicles: [v('MAN Tandem', 'HR-11-MON / HR-34-DEN', 9000, 117, [6.43, 9.05], 2.48, 3.05, [5700, 7500])],
  },
  {
    id: 'camion-mare', shape: 'truck', drawn: 'HR-56-MON',
    vehicles: [
      v('MAN', 'HR-24-BEA', 11990, 49.5, [7.2], 2.5, 2.6),
      v('Renault 44AH', 'HR-98-MON', 10400, 52, [8.2], 2.45, 2.6),
      v('MAN', 'HR-56-MON', 9300, 52, [8.2], 2.47, 2.58),
    ],
  },
  {
    id: 'camion', shape: 'truck', drawn: 'HR-17-MON',
    vehicles: [
      v('MAN', 'HR-53-MON', 6200, 47, [7.6], 2.5, 2.5),
      v('VW MAN 12.22', 'HR-17-MON', 6000, 65, [9.7], 2.5, 2.7),
      v('MAN', 'HR-85-BEA', 5600, 50, [7.6], 2.45, 2.7),
      v('MAN', 'HR-49-MIN', 5500, 62, [9.35], 2.48, 2.68),
      v('MAN', 'HR-75-BEA', 5400, 47, [7.2], 2.5, 2.6),
      v('VW MAN 12.22', 'HR-07-MON', 5000, 63, [9.5], 2.5, 2.7),
      v('MAN', 'HR-59-MON', 4900, 58, [8.2], 2.45, 2.92),
    ],
  },
  {
    id: 'utilitara', shape: 'van', drawn: 'HR-65-MON',
    vehicles: [v('Renault Master', 'HR-65-MON', 1500, 17, [4.1], 2.1, 2.05)],
  },
]
export const drawnVehicle = (g: Group) => g.vehicles.find((x) => x.plate.startsWith(g.drawn))!
