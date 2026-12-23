export type Photo = { n: number; width: number; height: number; alt: string }
const p = (n: number, width: number, height: number, alt: string): Photo => ({ n, width, height, alt })

const base = (f: Photo) => `/images/galerie-${String(f.n).padStart(2, '0')}`
export const full = (f: Photo) => `${base(f)}-${f.width}.webp`
export const srcSet = (f: Photo) => `${base(f)}-480.webp 480w, ${full(f)} ${f.width}w`

export const cabs = [
  { id: 'albastru', label: 'Albastru', alt: 'Camion albastru GRIGMAN Spedition' },
  { id: 'rosu', label: 'Roșu', alt: 'Camion roșu GRIGMAN Spedition' },
  { id: 'alb', label: 'Alb', alt: 'Camion alb GRIGMAN Spedition' },
  { id: 'verde', label: 'Verde', alt: 'Camion verde GRIGMAN Spedition' },
  { id: 'galben', label: 'Galben', alt: 'Camion galben GRIGMAN Spedition' },
]

export const row = p(8, 1024, 682, 'Șase camioane GRIGMAN parcate unul lângă altul: roșu, albastru, alb, verde, roșu și alb')
export const blue = p(7, 1024, 768, 'Camion albastru GRIGMAN Spedition cu semiremorcă neagră')
export const yard = p(32, 640, 480, 'Curtea firmei văzută de la șosea, cu trei steaguri GRIGMAN și camioanele parcate')
export const trailer = p(33, 890, 602, 'Camion roșu cu semiremorcă albastră pe care scrie GRIGMAN Spedition')

export const gallery: { title: string; items: Photo[] }[] = [
  {
    title: 'Camioane',
    items: [
      p(3, 1024, 768, 'Trei camioane GRIGMAN, albastru, roșu și alb, pe platforma de pietriș'),
      blue,
      p(10, 1024, 768, 'Camion alb cu semiremorcă neagră'),
      p(15, 1024, 682, 'Camion roșu cu semiremorcă roșie'),
      trailer,
      p(21, 640, 480, 'Camion verde cu semiremorcă, seara'),
      p(19, 640, 480, 'Camion roșu cu semiremorcă cisternă'),
      p(17, 640, 480, 'Cap tractor galben'),
      p(5, 1024, 768, 'Cap tractor alb, iarna'),
      p(12, 1024, 768, 'Cap tractor albastru, iarna'),
      p(23, 1024, 768, 'Cap tractor alb pe zăpadă, la lăsarea serii'),
      p(31, 1024, 682, 'Camion roșu cu semiremorcă gri, văzut din spate'),
    ],
  },
  {
    title: 'Flota în parcare',
    items: [
      row,
      p(13, 640, 480, 'Șir de camioane roșii, albastre și albe, cu un camion verde în față'),
      p(9, 640, 480, 'Camion albastru, trei camioane roșii și unul verde'),
      p(11, 1024, 682, 'Cinci camioane iarna, cel din față cu semiremorcă cisternă'),
      p(18, 640, 480, 'Cinci camioane pe platforma cu zăpadă'),
      p(22, 640, 480, 'Șapte camioane aliniate, seara'),
      p(24, 640, 480, 'Camioane verde, alb, roșu și galben'),
      p(6, 640, 480, 'Cinci camioane pe cer înnorat: două roșii, verde, alb și galben'),
      p(14, 640, 480, 'Camioane roșii, verde, alb și galben, văzute din lateral'),
      p(20, 640, 480, 'Cinci camioane aliniate pe platforma de pietriș'),
      p(16, 1024, 682, 'Cinci camioane pe platforma înghețată'),
      p(30, 1024, 768, 'Două camioane albe și două albastre, iarna'),
    ],
  },
  {
    title: 'La sediu, în Arbore',
    items: [
      p(1, 500, 440, 'Trei steaguri GRIGMAN Spedition: roșu, alb și albastru'),
      yard,
      p(4, 640, 480, 'Steagurile și camioanele parcate, văzute de la șosea'),
      p(2, 640, 480, 'Camioanele parcate, văzute printre copacii de la șosea'),
      p(25, 1024, 768, 'Cap tractor albastru în fața steagurilor GRIGMAN'),
      p(27, 1024, 682, 'Cap tractor roșu văzut din spate'),
      p(28, 1024, 682, 'Cinci camioane cu semiremorci cisternă, iarna'),
      p(26, 640, 480, 'Cinci camioane sub ramurile unui copac'),
    ],
  },
]
