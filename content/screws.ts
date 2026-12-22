import type { Text } from '@/site/routes'
import type { ImageKey } from './images'

/** Sizes in mm and pieces per box, as published on https://www.pegazus.ro/index.php?fo=1&al=6 */
export const SCREWS: { id: string; img: ImageKey; name: Text; use: Text; drive: string; finish: Text; thick?: string; sizes: [string, number][] }[] = [
  {
    id: 'frame', img: 'screwFrame', drive: 'Torx 30',
    name: { hu: 'Tokrögzítő csavarok', ro: 'Șuruburi de montaj', en: 'Frame anchor screws' },
    use: {
      hu: 'Műanyag, fa és alumínium nyílászárók rögzítéséhez. Megfelelő hosszúságú előfúrás után közvetlenül a falba csavarható, dübel nélkül.',
      ro: 'Pentru fixarea ramelor de tâmplărie din PVC, lemn sau aluminiu. Se montează direct în perete, fără dibluri, după găurirea la lungimea potrivită.',
      en: 'For direct fastening of plastic, wood and aluminium windows in masonry and concrete, without anchors.',
    },
    finish: { hu: 'sárga vagy fehér horganyzott', ro: 'zincat galben sau alb', en: 'yellow or white zinc' },
    sizes: [['7,5 × 72', 100], ['7,5 × 92', 100], ['7,5 × 112', 100], ['7,5 × 132', 100], ['7,5 × 152', 100], ['7,5 × 182', 100], ['7,5 × 212', 100]],
  },
  {
    id: 'hardware', img: 'screwHardware', drive: 'PH2',
    name: { hu: 'Vasazatrögzítő csavarok', ro: 'Șuruburi autofiletante pentru feronerie', en: 'Screws for window hardware' },
    use: {
      hu: 'Műanyag és fa nyílászárók vasazatának rögzítésére. Tűhegyű, a feje a vasazat furataiba illeszkedik.',
      ro: 'Pentru prinderea feroneriei pe tâmplărie din PVC și lemn. Vârful ajută la montaj, iar capul se potrivește în găurile feroneriei.',
      en: 'For fixing hardware on PVC and wood windows. The head is slightly curved.',
    },
    finish: { hu: 'horganyzott', ro: 'zincat alb', en: 'zinc' },
    sizes: [['4,2 × 25', 2000], ['4,2 × 30', 1000], ['4,2 × 35', 1000], ['4,2 × 55', 500]],
  },
  {
    id: 'self-drilling', img: 'screwSelf', drive: 'PH2',
    name: { hu: 'Önfúró csavarok merevítőacélhoz', ro: 'Șuruburi autoforante pentru armături', en: 'Self-drilling screws for reinforcement' },
    use: {
      hu: 'Süllyesztett fejű csavar műanyag nyílászárók merevítővasazatának rögzítésére.',
      ro: 'Șurub cu cap înecat pentru fixarea armăturilor la ferestrele din PVC.',
      en: 'For fixing metal reinforcement in PVC windows.',
    },
    finish: { hu: 'horganyzott', ro: 'zincat alb', en: 'zinc' },
    sizes: [['3,9 × 16', 2000], ['3,9 × 19', 2000], ['3,9 × 25', 1500], ['3,9 × 32', 1000]],
  },
  {
    id: 'wood', img: 'screwWood', drive: 'PZ2',
    name: { hu: 'Süllyesztett fejű facsavarok, DIN 7505A', ro: 'Șuruburi pentru lemn cu cap înecat, DIN 7505A', en: 'Countersunk wood screws, DIN 7505A' },
    use: { hu: 'Általános célú csavar.', ro: 'Șurub de uz general.', en: 'General purpose screw.' },
    finish: { hu: 'horganyzott', ro: 'zincat alb', en: 'zinc' },
    sizes: [['3,5 × 35', 1000], ['4 × 35', 1000]],
  },
]
