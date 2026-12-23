/** The firm's own two lists of work ("Service auto", "Service rapid"), sorted here by part of the car. */
export type Works = { title: string; items: string[] }[]
export const allWorks: Works = [
  { title: 'Frâne', items: ['plăcuțe de frână', 'etrier', 'tambur'] },
  {
    title: 'Suspensie și direcție',
    items: ['amortizor', 'telescop', 'arc', 'bucșă', 'rotulă', 'braț', 'capăt de bară', 'fuzetă', 'rulmenți', 'casetă de direcție', 'punte', 'volan', 'reglaj geometrie'],
  },
  {
    title: 'Motor',
    items: ['ulei', 'antigel', 'curea de distribuție', 'pompă de apă', 'bujii', 'injectoare', 'turbină', 'catalizator', 'cablu de accelerație', 'verificare cu tester'],
  },
  { title: 'Transmisie', items: ['ambreiaj', 'volantă', 'cutie de viteze', 'planetară', 'repartitor'] },
  { title: 'Roți', items: ['anvelope', 'jante', 'prezoane', 'reparat pană'] },
  { title: 'Electrică', items: ['baterie', 'alternator', 'bec', 'contact'] },
  { title: 'Climatizare', items: ['completat freon', 'filtru de polen'] },
  { title: 'Caroserie și interior', items: ['ștergătoare', 'oglinzi', 'cheder', 'lonjeron', 'huse', 'polish profesional'] },
]
export const quickWorks: Works = [
  { title: 'Frâne', items: ['plăcuțe de frână'] },
  { title: 'Suspensie și direcție', items: ['bucșă', 'rotulă', 'braț', 'capăt de bară', 'rulmenți', 'volan'] },
  { title: 'Motor', items: ['ulei', 'antigel', 'bujii'] },
  { title: 'Roți', items: ['anvelope', 'jante', 'reparat pană'] },
  { title: 'Electrică', items: ['baterie', 'bec', 'contact'] },
  { title: 'Climatizare', items: ['completat freon', 'filtru de polen'] },
  { title: 'Exterior și interior', items: ['ștergătoare', 'oglinzi', 'huse'] },
]
