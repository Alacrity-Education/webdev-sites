import type { Pages } from './types'

/** English covers the pages that the official website has in English. */
export const en: Pages = {
  tiltTurn: {
    name: 'Tilt & turn windows',
    title: 'Tilt and turn window hardware',
    description: 'Maco Multi-Trend tilt and turn hardware for wood and PVC windows at Pegazus, Odorheiu Secuiesc: function, rebate gap, catalogue and fitting instructions.',
    lead: 'Maco Multi-Trend: one hardware system for wood and PVC windows. Security and functions can be added step by step.',
    img: 'gear',
    blocks: [
      { kind: 'features', title: 'Secure windows', items: [
        { img: 'cams', text: 'Security cams can be added step by step to raise the security level. They adjust themselves to a gap between 10 and 14 mm. The ±19 mm travel gives more tolerance when positioning the striker plates.' },
        { img: 'mishandling', text: 'The sash lifter and mishandling device is factory-fitted to the drive gear. It lifts a dropped sash to the correct position and extends the service intervals.' },
      ] },
      { kind: 'features', title: 'Look and ventilation', items: [
        { img: 'caps', text: 'Hinges can be fully concealed. Visible ones take cover caps that match the colour of the handles. Night ventilation is added by replacing just the scissor stay.' },
      ] },
      { kind: 'features', title: 'For the window maker', items: [
        { img: 'adjust', text: 'Hinges adjust in every direction, and the gasket pressure is simple to set.' },
        { img: 'coupling', text: 'Thanks to the coupling system no special cropping machine is needed. The cutting tolerance is at most 10 mm.' },
        { img: 'clips', text: 'Clips on the back of the hardware shorten installation. The basic hardware suits both PVC and wood windows and uses only a few types of parts.' },
      ] },
      { kind: 'specs', title: 'Which hinges fit?', rows: [
        ['Profile measures', 'A, B and C (as in the drawing)'],
        ['Rebate gap', '4 or 12 mm'],
        ['Window shapes', 'round and angled ones too'],
      ], img: ['profile'], note: 'These measures determine the hinge size. The system is compatible with a wide range of PVC and wood window profiles.' },
    ],
  },
  tiltSlide: {
    name: 'Tilt & slide windows',
    title: 'Tilt and slide window and terrace door hardware',
    description: 'The four Maco tilt and slide systems: SKB-S, SKB-SE, SKB-Z and PAS. Sash rebate sizes, sash weights, catalogues and fitting instructions.',
    lead: 'A good solution when easy operation, burglar protection and thermal insulation matter equally. Maco offers four systems.',
    img: 'slideCarriage',
    blocks: [
      { kind: 'cards', title: 'The four systems', items: [
        { name: 'SKB-S, standard', list: ['Tilt and slide operated by hand', 'Sash hardware: Maco Multi-Trend or Multi-Matic'], rows: [['Rebate width', '650–1650 mm'], ['Rebate height', '1000–2350 mm'], ['Sash weight', 'up to 160 kg']] },
        { name: 'SKB-SE, self-engaging', list: ['Engages automatically at the roller', 'Sash hardware: Maco Multi-Trend or Multi-Matic'], rows: [['Rebate width', '650–1650 mm'], ['Rebate height', '1000–2350 mm'], ['Sash weight', 'up to 160 kg']] },
        { name: 'SKB-Z, positive control', list: ['Tilt and slide controlled one-handed with the handle', 'Security roller cams as standard'], rows: [['Rebate width', '720–2000 mm'], ['Rebate height', '900–2700 mm'], ['Sash weight', 'up to 200 kg, with additional rollers']] },
        { name: 'PAS, parallel ventilation', list: ['For ventilation the sash moves out parallel to the frame, hardly visible from outside', 'Ventilation with RC2 security certification', 'An energy store pulls the sash towards the frame'], rows: [['Rebate width', '750–2000 mm'], ['Rebate height', '840–2450 mm'], ['Sash weight', 'up to 200 kg, with additional rollers']] },
      ], note: 'Please check the heights in the Maco documents too before ordering: the 2014 SKB-Z catalogue gives a maximum rebate height of 2400 mm, the fitting instructions 2700 mm.' },
      { kind: 'specs', title: 'Common to all four', rows: [
        ['Distance between frame and sash', '122–125 mm'],
        ['Frame clearance for the track', '35 mm'],
        ['Roller adjustment', 'with a Tx key'],
        ['Lift-out protection', 'on the rollers'],
        ['Handles', 'from the matching Maco range'],
      ] },
      { kind: 'gallery', img: ['slideCorner', 'slideCover', 'slideDoor'] },
    ],
  },
  liftSlide: {
    name: 'Lift & slide windows',
    title: 'Lift and slide door hardware',
    description: 'Maco lift and slide hardware for wood and PVC terrace doors: rollers up to 400 kg, thresholds, opening schemes and workshop drawings.',
    lead: 'Large openings that join the living space with the terrace and the garden. For wood and PVC joinery.',
    img: 'terrace',
    blocks: [
      { kind: 'specs', title: 'Rollers', rows: [
        ['Standard roller', '150 kg'],
        ['Optional roller', '300 kg'],
        ['With additional rollers', 'up to 400 kg'],
      ], img: ['carriage'], note: 'According to pegazus.ro, a sash of up to 400 kg can still be moved with one hand.' },
      { kind: 'text', title: 'Thresholds', body: ['Aluminium or Fibertherm (fibreglass reinforced plastic) thresholds in different widths and forms. They insulate well and expand very little, and the shape of the tracks helps the rollers run. They suit all the opening schemes below.'], img: ['trackLow', 'trackTop'] },
      { kind: 'text', title: 'A complete system from one supplier', body: ['Rollers, thresholds, guide tracks and accessories that work together. Fitting is easy, and detailed technical drawings can be downloaded.'] },
      { kind: 'text', title: 'Opening schemes', body: ['The letters are those used in the workshop drawings.'], img: ['schemes'] },
      { kind: 'gallery', img: ['terraceHouse', 'terraceFloor'] },
    ],
  },
  hinges: {
    name: 'Hinges',
    title: 'Door hinges',
    description: 'TB100 entrance door hinge for wood and PVC doors up to 100 kg: colours, adjustment and dimension drawing.',
    lead: 'TB100: a hinge that adjusts in three directions, for house doors in frequent use, up to a sash weight of 100 kg.',
    img: 'tbWhite',
    blocks: [
      { kind: 'specs', title: 'TB100 entrance door hinge', rows: [
        ['Material', 'zinc die-cast'],
        ['Door', 'PVC or wood; opening inwards or outwards, left or right'],
        ['Sash weight', 'up to 100 kg'],
        ['Colours', 'white RAL 9016, brown RAL 8019, pearl gold RAL 1036, silver RAL 9006'],
        ['Projection thickness', '13.5–16.5 mm or 18.5–21.5 mm'],
        ['Lateral adjustment', '+5 / −5 mm'],
        ['Height adjustment', '+4 / −1 mm'],
        ['Closing pressure adjustment', '+1.5 / −1.5 mm'],
        ['Standard', 'certified to EN 1935'],
      ], img: ['tbDrawing'], note: 'The Romanian page of pegazus.ro lists only three colours, without pearl gold. Please ask which ones are available.' },
      { kind: 'gallery', img: ['tbWhite', 'tbBrown'] },
    ],
  },
  cylinders: {
    name: 'Cylinders',
    title: 'Lock cylinders',
    description: 'Double and knob cylinders from 30/30 mm to a total length of 110 mm, standard profile with 6 pins, supplied with 3 keys.',
    lead: 'Double and knob cylinders, from a basic length of 30/30 mm up to 110 mm in total.',
    img: 'cylDouble',
    blocks: [
      { kind: 'specs', title: 'Data', rows: [
        ['Material', 'brass, matt nickel-plated'],
        ['Profile', 'standard, 6 pins'],
        ['Emergency function', 'opens from both sides'],
        ['Basic length', '30/30 mm'],
        ['Longer sizes', 'in 5 mm steps on one or both sides, up to 110 mm in total'],
        ['Keys', '3; every cylinder has its own locking'],
        ['Certification', 'EN 1303:2005'],
      ], img: ['cylKnob'] },
    ],
  },
  weatherBars: {
    name: 'Weather bars',
    title: 'Aluminium weather bars',
    description: 'BUG aluminium weather bars for wooden windows: rebates of 19, 22 and 25 mm, anodised or white finish, catalogue and drawings.',
    lead: 'BUG profiles that protect the lower part of a wooden casement from the weather, especially from hail.',
    img: 'bar',
    blocks: [
      { kind: 'specs', title: 'Data', rows: [
        ['Rebate areas', '19, 22 and 25 mm'],
        ['Finish', 'anodised natural, middle bronze or dark bronze; white RAL 9016'],
        ['Mounting', 'with plastic clips'],
        ['Ends', 'elastic end pieces'],
      ], img: ['barEnd'], note: 'The profiles fit most standard wood window profiles. The drawings help to choose the right type.' },
      { kind: 'text', title: 'With or without insulation', body: ['The insulation joined to the profile reduces condensation on the rebate bar and keeps the seal from freezing on.'] },
    ],
  },
  screws: {
    name: 'Screws',
    title: 'Screws for windows and doors',
    description: 'Frame anchor, hardware, self-drilling and wood screws: sizes in millimetres, drive and pieces per box.',
    lead: 'Four kinds of screws, with their sizes and the number of pieces in a box.',
    blocks: [],
  },
  more: {
    name: 'Sealants, handles, mosquito nets',
    title: 'Sealants, handles and mosquito nets',
    description: 'Sealing profiles, silicones, PU foam, handles and mosquito nets at Pegazus, Odorheiu Secuiesc. Please call to ask what is available.',
    lead: 'There is no detailed list of these on the website. Please call or visit the shop to ask what is available now.',
    blocks: [
      { kind: 'text', id: 'sealants', title: 'Sealants', list: ['Sealing profiles for windows and doors', 'Silicones', 'PU foam'] },
      { kind: 'todo', title: 'Range of sealants', text: 'drawings of the profiles, types and packs of silicone and foam.' },
      { kind: 'text', id: 'handles', title: 'Handles', body: ['We supply handles too. The home page of pegazus.ro also shows the Hoppe logo.'] },
      { kind: 'todo', title: 'Range of handles', text: 'types, colours and photos.' },
      { kind: 'text', id: 'nets', title: 'Mosquito nets', body: ['Mosquito nets and profiles.'] },
      { kind: 'todo', title: 'Range of nets', text: 'types (fixed, hinged, roller), sizes, colours, and whether they are made to measure.' },
    ],
  },
}
