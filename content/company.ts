/** Company facts, as published on opristrans.ro. */
export const OFFICIAL = 'https://www.opristrans.ro/'
export const QUOTE_FORM = 'https://www.opristrans.ro/transport-intern-si-international-cerere-oferta'
export const CONTACT_FORM = 'https://www.opristrans.ro/transport-intern-si-international-contact'
export const NAME = 'Opris Trans'
export const LEGAL = 'Opris Trans S.R.L.'
export const STREET = 'Str. Paris nr. 16'
export const TOWN = 'Satu Mare, jud. Satu Mare'
export const PHONE = '0361 427 888'
export const MOBILE = '0744 284 850'
export const FAX = '0361 427 886'
export const EMAIL = 'office@opristrans.ro'
export const MAP = 'https://www.google.com/maps/search/?api=1&query=Strada+Paris+16%2C+Satu+Mare'

/** A blank request with the three things the company asks for. */
export const QUOTE_MAIL = `mailto:${EMAIL}?subject=${encodeURIComponent('Cerere ofertă transport')}&body=${encodeURIComponent('De la:\r\nDestinația:\r\nDescriere:\r\n')}`

export const clients = ['SC Autonet Import SRL', 'SC Electrolux Romania SA', 'SC Schlemmer Romania SRL', 'ATP Exodus SRL']

export const truckPhoto = {
  url: 'https://www.opristrans.ro/images/kamion.jpg',
  width: 346,
  height: 629,
  alt: 'Camion albastru pe șosea, văzut din față',
}

export type Kind = 'tarp' | 'garment' | 'twelve' | 'seven' | 'van'
export const fleet: { kind: Kind; count: number; name: string; detail?: string }[] = [
  { kind: 'tarp', count: 2, name: 'camioane de 20\u00a0de\u00a0tone', detail: 'cu prelată normală' },
  { kind: 'garment', count: 1, name: 'camion de 20\u00a0de\u00a0tone', detail: 'cu dubă pentru confecții' },
  { kind: 'twelve', count: 1, name: 'camion de 12\u00a0tone', detail: '7,40\u00a0×\u00a02,45\u00a0×\u00a03\u00a0m, sarcină utilă 5.000\u00a0kg' },
  { kind: 'seven', count: 5, name: 'camioane de 7,5\u00a0tone' },
  { kind: 'van', count: 2, name: 'sprintere', detail: 'pentru transporturi urgente' },
]
