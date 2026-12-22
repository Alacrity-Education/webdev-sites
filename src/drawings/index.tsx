import React from 'react'
import { box, crate, dimension, dividers, openBox, ORANGE, pallet, PALLET, scene, sheet, WHITE } from './iso'

/** Our own drawings of the products, used where a page needs a picture larger than the firm's photos. */
const DRAWINGS = {
  gama: () =>
    scene(
      () => [
        pallet(0, 0, 0),
        box(0, 0, PALLET, 60, 40, 32),
        box(60, 0, PALLET, 60, 40, 32),
        box(0, 40, PALLET, 60, 40, 32),
        box(60, 40, PALLET, 60, 40, 32),
        sheet(0, 0, PALLET + 32, 120, 80, 2.6, ORANGE),
        box(0, 0, PALLET + 34.6, 60, 40, 32),
        box(60, 0, PALLET + 34.6, 60, 40, 32, WHITE),
        box(0, 40, PALLET + 34.6, 60, 40, 32),
        crate(152, 12, 0, 50, 36, 19),
        openBox(122, 116, 0, 44, 34, 28, 16),
        sheet(-6, 118, 0, 66, 44, 7),
        sheet(-3, 115, 7, 66, 44, 7),
      ],
      'Desen: cutii de carton așezate pe un palet de lemn, cu o placă separatoare între rânduri; lângă palet, o lădiță, o cutie deschisă și plăci de carton ondulat',
    ),
  'separator-palet': () =>
    scene(
      () => [
        pallet(0, 0, 0),
        box(0, 0, PALLET, 60, 40, 28),
        box(60, 0, PALLET, 60, 40, 28),
        box(0, 40, PALLET, 60, 40, 28),
        box(60, 40, PALLET, 60, 40, 28),
        sheet(0, 0, PALLET + 42, 120, 80, 4, ORANGE),
        box(0, 0, PALLET + 60, 60, 40, 28),
        box(60, 0, PALLET + 60, 60, 40, 28),
        box(0, 40, PALLET + 60, 60, 40, 28),
        box(60, 40, PALLET + 60, 60, 40, 28),
      ],
      'Desen: o placă de carton ondulat între două rânduri de cutii, pe un palet',
    ),
  'separator-cutie': () =>
    scene(
      () => [openBox(0, 0, 0, 72, 48, 38, 20, undefined, dividers(0, 0, 14, 72, 48, 36, 2, 1))],
      'Desen: separatoare de carton care împart interiorul unei cutii deschise',
    ),
  dimensiuni: () =>
    scene(
      () => [
        openBox(0, 0, 0, 60, 40, 34, 0.01),
        dimension([0, 47, 0], [60, 47, 0], 'lungime', 'left'),
        dimension([68, 40, 0], [68, 0, 0], 'lățime', 'right'),
        dimension([60, -9, 0], [60, -9, 34], 'înălțime', 'right'),
      ],
      'Desen: o cutie cu cele trei dimensiuni marcate: lungime, lățime și înălțime',
    ),
  palet: () =>
    scene(
      () => [pallet(0, 0, 0), dimension([0, 90, 0], [120, 90, 0], '1200 mm', 'left'), dimension([130, 80, 0], [130, 0, 0], '800 mm', 'right')],
      'Desen: palet tip Euro, cu laturile de 1200 și 800 mm',
    ),
}

export type DrawingName = keyof typeof DRAWINGS

export const Drawing: React.FC<{ name: DrawingName }> = ({ name }) => {
  if (!DRAWINGS[name]) throw new Error(`content: there is no drawing "${name}"`)
  return DRAWINGS[name]()
}
