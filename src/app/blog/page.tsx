import { Ext, PageHead } from '@/components/Parts'
import { getBlog } from '@/site/data'
import { formatDate } from '@/site/dates'
import { OFFICIAL } from '@/site/links'
import { page } from '@/site/meta'

export const metadata = page('Blog FITPTI', 'Cronici și impresii despre spectacolele din Festivalul Internațional de Teatru pentru Publicul Tânăr Iași.')

export default async function Page() {
  return (
    <>
      <PageHead title="Blog FITPTI" lead="Cronici și impresii despre spectacolele din festival. Textele întregi se citesc pe site-ul oficial." />
      <div className="wrap section">
        <ul className="blog">
          {(await getBlog()).map((b) => (
            <li key={b.url}>
              <h2><Ext href={b.url}>{b.title}</Ext></h2>
              <p className="by">{b.author}, <time dateTime={b.date}>{formatDate(b.date)}</time></p>
              <p>{b.excerpt}</p>
            </li>
          ))}
        </ul>
        <p className="after"><Ext href={`${OFFICIAL}/category/blog/`}>Toate articolele de pe blog</Ext></p>
      </div>
    </>
  )
}
