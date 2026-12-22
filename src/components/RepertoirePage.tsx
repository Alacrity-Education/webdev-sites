import { getShows, type Category } from '@/site/data'
import { CATEGORIES, toCard } from '@/site/show'

import { PageHead } from './Parts'
import { Repertoire } from './Repertoire'

const TABS: { label: string; path: string }[] = [
  { label: 'Toate', path: '/repertoriu' },
  ...Object.values(CATEGORIES).filter((c) => c.path).map((c) => ({ label: c.label, path: c.path! })),
  { label: 'video', path: '/repertoriu/video' },
]
export const RepertoireTabs = ({ path }: { path: string }) => (
  <nav className="chips" aria-label="Repertoriu">
    {TABS.map((t) => <a key={t.path} href={t.path} aria-current={t.path === path ? 'page' : undefined}>{t.label[0]!.toUpperCase() + t.label.slice(1)}</a>)}
  </nav>
)

export async function RepertoirePage({ category, lead }: { category?: Category; lead: string }) {
  const shows = (await getShows()).filter((s) => !category || s.category === category)
  return (
    <>
      <PageHead title={category ? CATEGORIES[category].title : 'Repertoriu'} lead={lead} />
      <div className="wrap section">
        <RepertoireTabs path={category ? CATEGORIES[category].path! : '/repertoriu'} />
        <Repertoire cards={shows.map(toCard)} />
      </div>
    </>
  )
}
