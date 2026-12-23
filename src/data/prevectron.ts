/** Prevectron 3, from the leaflet of 2015 and the data sheets rev. 02.2015 published at proenerg.ro. */
export const MODELS = [
  { name: '3TS 10', image: '/images/3ts-10.webp', code: '1503', advance: 10, weight: '1,8 kg', circuits: '2 perechi', size: '140 × 320 mm' },
  { name: '3TS 25', image: '/images/3ts-25.webp', code: '1513', advance: 25, weight: '2,0 kg', circuits: '3 perechi', size: '140 × 320 mm' },
  { name: '3S 40', image: '/images/3s-40.webp', code: '1523', advance: 40, weight: '3,0 kg', circuits: '3 perechi', size: '200 × 365 mm' },
  { name: '3S 50', image: '/images/3s-50.webp', code: '1533', advance: 50, weight: '3,3 kg', circuits: '4 perechi', size: '200 × 365 mm' },
  { name: '3S 60', image: '/images/3s-60.webp', code: '1543', advance: 60, weight: '3,9 kg', circuits: '6 perechi', size: '200 × 365 mm' },
] as const

export type Level = { name: string; kind: string; sphere: number; heights: number[]; radii: Record<string, number[]> }

/** Protection radius in metres: for each level, one row per model and one figure per height. */
export const LEVELS: Level[] = [
  {
    name: 'I', kind: 'întărit', sphere: 20, heights: [2, 3, 4, 5, 6, 10, 15, 20],
    radii: {
      '3S 60': [31, 47, 63, 79, 79, 79, 80, 80],
      '3S 50': [27, 41, 55, 68, 69, 69, 70, 70],
      '3S 40': [23, 35, 46, 58, 58, 59, 60, 60],
      '3TS 25': [17, 25, 34, 42, 43, 44, 45, 45],
      '3TS 10': [10, 15, 21, 26, 27, 28, 30, 30],
    },
  },
  {
    name: 'II', kind: 'întărit', sphere: 30, heights: [2, 3, 4, 5, 10, 15, 20, 30],
    radii: {
      '3S 60': [34, 52, 69, 86, 88, 89, 89, 90],
      '3S 50': [30, 46, 61, 76, 77, 79, 79, 80],
      '3S 40': [26, 39, 52, 65, 67, 68, 69, 70],
      '3TS 25': [20, 29, 39, 49, 51, 53, 54, 55],
      '3TS 10': [12, 19, 25, 31, 35, 37, 39, 40],
    },
  },
  {
    name: 'III', kind: 'normal', sphere: 45, heights: [2, 3, 4, 5, 10, 15, 20, 45],
    radii: {
      '3S 60': [39, 58, 78, 97, 99, 101, 102, 105],
      '3S 50': [34, 52, 69, 86, 88, 90, 92, 95],
      '3S 40': [30, 45, 60, 75, 77, 80, 81, 85],
      '3TS 25': [23, 34, 46, 57, 61, 63, 65, 70],
      '3TS 10': [15, 23, 30, 38, 42, 46, 49, 55],
    },
  },
  {
    name: 'IV', kind: 'normal', sphere: 60, heights: [2, 3, 4, 5, 10, 20, 45, 60],
    radii: {
      '3S 60': [43, 64, 85, 107, 109, 113, 119, 120],
      '3S 50': [38, 57, 76, 95, 98, 102, 109, 110],
      '3S 40': [33, 50, 67, 84, 87, 92, 99, 100],
      '3TS 25': [26, 39, 52, 65, 69, 75, 84, 85],
      '3TS 10': [17, 26, 34, 43, 49, 57, 68, 70],
    },
  },
]
