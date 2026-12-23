/** Prices in lei, as published on https://autovariant.ro/ (undated, read on 23 December 2026). */
export type Price = { name: string; price: string }

/** "Prețurile conțin TVA" stands under this list on the firm's page. */
export const geometry: Price[] = [
  { name: 'Dacia, Tico, Matiz', price: '90 lei' },
  { name: 'Logan, Sandero, Pick Up', price: '100 lei' },
  { name: 'Autoturism, punte față', price: '120 lei' },
  { name: 'Autoturism, punte spate', price: '80 lei' },
  { name: 'Jeep, SUV, punte față', price: '150 lei' },
  { name: 'Jeep, SUV, punte spate', price: '100 lei' },
  { name: 'Autoutilitară, sarcină 500–⁠1000 kg', price: '140 lei' },
]
export const workshop: Price[] = [
  { name: 'Constatare', price: '100 lei' },
  { name: 'Degripare mecanism direcție', price: '50 lei' },
  { name: 'Diagnoză auto multimarcă', price: '100 lei' },
  { name: 'Ora de manoperă la mecanică', price: '150 lei/oră' },
]

/** [part, pieces, price]: the firm's table "Manoperă mecanică", grouped here by kind of work. */
export type Labour = [string, string, string]
export const labour: { title: string; rows: Labour[] }[] = [
  {
    title: 'Direcție și suspensie',
    rows: [
      ['Cap de bară', '1', '30 lei'],
      ['Bieletă de direcție', '1', '30 lei'],
      ['Bieletă antiruliu', '2', '30 lei'],
      ['Bucși bară stabilizatoare', '', '40 lei'],
      ['Amortizor cu 1 prindere', '1', '60 lei'],
      ['Amortizor cu 2 prinderi', '1', '45 lei'],
      ['Amortizor spate', '1', '35–70 lei'],
      ['Basculă (braț oscilant)', '1', '50 lei'],
      ['Basculă (braț oscilant) spate', '1', '35–60 lei'],
    ],
  },
  {
    title: 'Frâne',
    rows: [
      ['Plăcuțe frână față', '1', '35–60 lei'],
      ['Discuri față', '1', '35–60 lei'],
      ['Discuri spate', '1', '35–60 lei'],
      ['Saboți frână', '1', '50–80 lei'],
      ['Plăcuțe frână', '1', '35–60 lei'],
      ['Lichid frână', '1', '70–150 lei'],
    ],
  },
  {
    title: 'Uleiuri, filtre, antigel',
    rows: [
      ['Ulei + filtru', '1', '30–45 lei'],
      ['Filtru aer', '1', '20–40 lei'],
      ['Filtru combustibil', '1', '10–40 lei'],
      ['Antigel', '1', '35–60 lei'],
      ['Ulei cutie', '1', '40–80 lei'],
      ['Ulei grup (diferențial)', '1', '40–80 lei'],
    ],
  },
  {
    title: 'Planetară, eșapament, baterie, becuri',
    rows: [
      ['Planetară', '1', '50–85 lei'],
      ['Tobă eșapament', '1', '60–100 lei'],
      ['Baterie', '1', '15–40 lei'],
      ['Bec poziție', '1', '10–20 lei'],
      ['Bec fază scurtă', '1', '20–40 lei'],
      ['Bec fază lungă', '1', '20–40 lei'],
      ['Montat proiectoare', '1', '40–80 lei'],
    ],
  },
]
