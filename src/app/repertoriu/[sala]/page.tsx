import { RepertoirePage } from '@/components/RepertoirePage'
import type { Category } from '@/site/data'
import { page } from '@/site/meta'
import { CATEGORIES } from '@/site/show'

const LEADS = {
  'sala-mare': 'Spectacole pentru copii și familii, jucate în sala mare.',
  'sala-mica': 'Spectacole pentru copii, multe cu păpuși și marionete, jucate în sala mică.',
  tineret: 'Spectacole pentru liceeni și adulți tineri, inclusiv proiectul „Teatrul trece Bacul”.',
}
type Sala = keyof typeof LEADS
type Props = { params: Promise<{ sala: Sala }> }

export const dynamicParams = false
export const generateStaticParams = () => Object.keys(LEADS).map((sala) => ({ sala }))
export async function generateMetadata({ params }: Props) {
  const { sala } = await params
  return page(CATEGORIES[sala as Category].title, `${LEADS[sala]} Vârsta recomandată și durata fiecărui titlu.`)
}
export default async function Page({ params }: Props) {
  const { sala } = await params
  return <RepertoirePage category={sala} lead={LEADS[sala]} />
}
