import React from 'react'

/** The site's motif: a riveted data plate, with the details the company asks for in its offer form. */
const FIELDS = ['Denumire utilaj', 'Model utilaj', 'Serie șasiu', 'Motor utilaj', 'Seria motorului']

export const Plate: React.FC = () => (
  <div className="plate">
    <p className="plate-title">Datele utilajului</p>
    <ul>
      {FIELDS.map((f) => (
        <li key={f}>{f}</li>
      ))}
    </ul>
    <i />
    <i />
    <i />
    <i />
  </div>
)

export const mailto = (email: string, about = '') =>
  `mailto:${email}?subject=${encodeURIComponent(`Cerere de ofertă${about && `: ${about}`}`)}&body=${encodeURIComponent(
    ['Bună ziua,', '', 'Vă rog o ofertă pentru:', '', 'Produse solicitate: ', '', ...FIELDS.map((f) => `${f}: `), '', 'Nume: ', 'Telefon: '].join('\r\n'),
  )}`
