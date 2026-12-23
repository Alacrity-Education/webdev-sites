/**
 * The two floors of the house, traced from the company's own plans. Points are in the pixels
 * of each enlarged plan; `at` turns them into centimetres, with the front of the house at the
 * bottom and both floors lying exactly over each other.
 */
type P = [number, number]
type Room = { id: string; name: string; area: string; shape: P[]; label?: P; outside?: boolean }
type Floor = {
  id: string
  title: string
  height: string
  at: (p: P) => P
  walls: P[]
  rooms: Room[]
  doors: [number, number, number, number][]
  windows: [number, number, number, number][]
  posts: [number, number, number, number][]
  stairs: { box: [number, number, number, number]; split: number }
  steps?: P[]
}
const box = (a: number, b: number, c: number, d: number): P[] => [[a, b], [c, b], [c, d], [a, d]]
const r = Math.round

export const FLOORS: Floor[] = [
  {
    id: 'parter',
    title: 'Parter',
    height: '2,65 m',
    at: ([x, y]) => [r((y - 57) / 1.544), r(750 - (x - 662) / 1.544)],
    walls: [[160, 57], [1820, 57], [1820, 675], [1317, 675], [1317, 1563], [662, 1563], [662, 1339], [315, 1339], [315, 675], [160, 675]],
    rooms: [
      { id: 'living', name: 'Living', area: '22,95', shape: [[701, 490], [1008, 490], [1008, 675], [1278, 675], [1278, 1524], [701, 1524]], label: [960, 1100] },
      { id: 'bucatarie', name: 'Bucătărie', area: '10,50', shape: box(200, 96, 662, 636) },
      { id: 'birou', name: 'Birou', area: '8,75', shape: box(1047, 96, 1433, 636) },
      { id: 'ct', name: 'CT', area: '7,00', shape: box(1472, 96, 1780, 636) },
      { id: 'hol-acces', name: 'Hol acces', area: '4,40', shape: box(355, 961, 678, 1301) },
      { id: 'wc-parter', name: 'WC', area: '3,40', shape: box(355, 675, 678, 938) },
      { id: 'terasa-parter', name: 'Terasă', area: '11,65', shape: box(1317, 675, 1641, 1563), outside: true },
      { id: 'terasa-acces', name: 'Terasă acces', area: '5,93', shape: [[84, 675], [315, 675], [315, 1339], [84, 1339]], outside: true },
    ],
    doors: [[662, 490, 701, 628], [1008, 490, 1047, 628], [1480, 636, 1600, 675], [678, 686, 701, 810], [678, 961, 701, 1208], [315, 975, 355, 1208], [1278, 762, 1317, 1010]],
    windows: [[392, 57, 485, 96], [160, 297, 200, 543], [1062, 57, 1155, 96], [1325, 57, 1417, 96], [1780, 140, 1820, 233], [315, 690, 355, 783], [662, 1390, 701, 1482], [858, 1524, 951, 1563], [1278, 1203, 1317, 1296]],
    posts: [[1602, 1301, 1641, 1339], [160, 1301, 200, 1339]],
    stairs: { box: [701, 96, 1008, 490], split: 855 },
    steps: [[38, 1339], [648, 1339], [648, 1547], [583, 1547], [583, 1446], [38, 1446]],
  },
  {
    id: 'etaj',
    title: 'Etaj',
    height: '2,50 m',
    at: ([x, y]) => [r((y - 62) / 1.603), r(750 - (x - 656) / 1.603)],
    walls: [[135, 62], [1858, 62], [1858, 704], [1336, 704], [1336, 1393], [55, 1393], [55, 663], [135, 663]],
    rooms: [
      { id: 'dormitor-1', name: 'Dormitor 1', area: '10,50', shape: box(1336, 102, 1817, 663) },
      { id: 'dormitor-2', name: 'Dormitor 2', area: '15,14', shape: box(696, 704, 1295, 1353) },
      { id: 'dormitor-3', name: 'Dormitor 3', area: '14,18', shape: box(95, 704, 656, 1353) },
      { id: 'baie', name: 'Baie', area: '8,61', shape: [[175, 102], [656, 102], [656, 440], [440, 440], [440, 663], [175, 663]], label: [335, 290] },
      { id: 'wc-etaj', name: 'WC', area: '3,68', shape: box(1055, 102, 1311, 471) },
      { id: 'hol', name: 'Hol', area: '10,72', shape: [[464, 464], [696, 464], [696, 102], [1014, 102], [1014, 495], [1311, 495], [1311, 663], [464, 663]], label: [780, 552] },
      { id: 'terasa-etaj', name: 'Terasă', area: '17,51', shape: [[1336, 704], [1660, 704], [1660, 1625], [656, 1625], [656, 1393], [1336, 1393]], label: [1500, 1090], outside: true },
    ],
    doors: [[496, 440, 641, 464], [1071, 471, 1216, 495], [503, 663, 646, 704], [858, 663, 1000, 704], [1311, 516, 1336, 660], [1295, 795, 1336, 1050]],
    windows: [[135, 130, 175, 227], [135, 310, 175, 407], [1071, 62, 1167, 102], [1817, 150, 1858, 245], [1817, 318, 1858, 413], [55, 720, 95, 1160]],
    posts: [[1631, 1353, 1672, 1393], [1295, 1585, 1336, 1625]],
    stairs: { box: [696, 102, 1014, 480], split: 855 },
  },
]
