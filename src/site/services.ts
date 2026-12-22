/** The six service pages of http://www.imaxim.ro/, in the order of its menu. */
export const services: { id: string; title: string; short: string }[] = [
  {
    id: 'diagnosticare',
    title: 'Diagnosticare electronică',
    short: 'Gestiune electronică, aparate de comandă, injecție, ABS și ESP.',
  },
  { id: 'intretinere', title: 'Întreținere', short: 'Ulei, filtre, plăcuțe și lichid de frână, aer condiționat.' },
  { id: 'mecanica', title: 'Mecanică', short: 'Motor, cutie, frânare, suspensii, direcție, kit de distribuție.' },
  {
    id: 'tinichigerie',
    title: 'Tinichigerie și vopsitorie',
    short: 'Banc de redresat caroserii, sudură în puncte și cu argon, cabină de vopsitorie.',
  },
  { id: 'electrica', title: 'Electrică', short: 'Instalație electrică, electromotoare, alternatoare.' },
  { id: 'masuratori', title: 'Măsurători', short: 'Măsurarea caroseriei în 6 puncte simultan.' },
]
