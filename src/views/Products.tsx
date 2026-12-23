import { Drawing } from '@/components/Drawing'
import { OrderList } from '@/components/OrderList'
import { Photo } from '@/components/Photo'
import { texts } from '@/content'
import { company, groups } from '@/lib/data'

export const Products = ({ lang }: { lang: 'ro' | 'hu' }) => {
  const t = texts[lang].products
  return (
    <>
      <div className="wrap page-head">
        <h1>{t.title}</h1>
        <p className="lead">{t.lead}</p>
        <p className="note">{t.note} <a href={company.phones[0].href}>{company.phones[0].label}</a></p>
      </div>
      <div className="wrap section">
        <OrderList
          t={t.order}
          email={company.email}
          phone={company.phones[0]}
          sections={groups.map((g) => ({
            id: g.id,
            name: g.name[lang],
            items: g.items.map((i) => i[lang]),
            drawing: <Drawing id={g.id} />,
            photos: g.photos.length > 0 && <div className="group-photos">{g.photos.map((p) => <Photo key={p.id} media={p} lang={lang} />)}</div>,
          }))}
        />
      </div>
    </>
  )
}
