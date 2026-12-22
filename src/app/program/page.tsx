import { Ext, Missing, PageHead } from '@/components/Parts'
import { Programme } from '@/components/Programme'
import { getProgramme, getShows } from '@/site/data'
import { formatDate } from '@/site/dates'
import { page } from '@/site/meta'
import { toRows } from '@/site/show'
import { buildTime } from '@/site/time'

export const metadata = page('Program', 'Spectacolele următoare la Teatrul Luceafărul Iași: data, ora, sala, vârsta recomandată și prețul biletului.')

export default async function Page() {
  const [shows, p] = await Promise.all([getShows(), getProgramme()])
  const checked = formatDate(p.checked)
  return (
    <>
      <PageHead title="Program" lead="Biletul costă 48 lei pentru adulți și 12 lei pentru școlari, iar la premiere 50 lei și 12,50 lei." />
      <div className="wrap section">
        <Programme rows={toRows(p.events, shows)} built={buildTime()} checked={checked} />
        <p className="after">
          Program preluat la {checked} din <Ext href={p.source}>calendarul oficial</Ext>. <Missing>programul pentru februarie 2027</Missing>
        </p>
      </div>
    </>
  )
}
