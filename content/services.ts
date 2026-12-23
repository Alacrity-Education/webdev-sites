import type { Lang } from '@/site/lang'

type Text = Record<Lang, string>
/** The company's own list of truck service work, in four groups. */
export const jobs: { title: Text; items: Text[] }[] = [
  { title: { ro: 'Diagnoză și teste', en: 'Diagnosis and tests' }, items: [
    { ro: 'Diagnoză pentru toate tipurile de camioane', en: 'Diagnosis for all types of trucks' },
    { ro: 'Diagnoză la semiremorci pentru sistemele de frânare Wabco, Knorr‑Bremse și Haldex', en: 'Trailer diagnosis for Wabco, Knorr‑Bremse and Haldex braking systems' },
    { ro: 'Test de frânare', en: 'Brake test' },
    { ro: 'Test de suspensie', en: 'Suspension test' },
    { ro: 'Verificări de tahografe', en: 'Tachograph checks' },
  ] },
  { title: { ro: 'Mecanică și electrică', en: 'Mechanical and electrical' }, items: [
    { ro: 'Întreținere și reparații', en: 'Maintenance and repairs' },
    { ro: 'Probleme mecanice', en: 'Mechanical faults' },
    { ro: 'Probleme electrice', en: 'Electrical faults' },
  ] },
  { title: { ro: 'Climatizare și încălzire', en: 'Air conditioning and heating' }, items: [
    { ro: 'Sisteme de climatizare', en: 'Air-conditioning systems' },
    { ro: 'Încălzitoare Eberspächer și Webasto', en: 'Eberspächer and Webasto heaters' },
  ] },
  { title: { ro: 'Caroserie și intervenții', en: 'Bodywork and breakdowns' }, items: [
    { ro: 'Tinichigerie și vopsitorie, reparații RCA și CASCO', en: 'Body and paint work, including repairs under RCA and CASCO insurance' },
    { ro: 'Echipă de depanare', en: 'Breakdown team' },
  ] },
]

export const servicePartners = ['Krone', 'Kögel', 'Schwarzmüller', 'Langendorf', 'Fliegl', 'Carrocerías Vic', 'Wabco', 'Knorr‑Bremse', 'Haldex', 'SAF', 'BPW', 'Hyva']
export const companyPartners = ['Kögel', 'Krone', 'Schwarzmüller', 'Carrocerías Vic', 'Haldex', 'Fliegl', 'Wabco', 'Knorr‑Bremse', 'SAF', 'BPW', 'Hyva', 'Edbo', 'Langendorf']
export const axleParts = ['BPW', 'SAF', 'ROR', 'SMB', 'Fruehauf', 'Daimler Chrysler']
export const bodyParts = ['Kögel', 'Krone', 'Schwarzmüller', 'Zasław Trailis', 'Schmitz', 'Pezzaioli', 'Leciñena', 'Langendorf']
