import { getEvents } from '@/site/content'
import { eventPath, fmtDate, VENUES } from '@/site/i18n'
import { pageMeta } from '@/site/meta'
import { EventPage } from '@/site/pages/Event'

type Args = { params: Promise<{ slug: string }> }
export const dynamicParams = false

export async function generateStaticParams() {
  return (await getEvents()).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Args) {
  const { slug } = await params
  const e = (await getEvents()).find((x) => x.slug === slug)!
  return pageMeta(
    'ro',
    eventPath(slug),
    e.title.ro,
    `${fmtDate(e.sessions[0]!.at, 'ro')}, ${VENUES[e.venue]!.ro}. ${e.lead.ro}`,
    e.poster?.url,
  )
}

export default async function Page({ params }: Args) {
  return <EventPage lang="ro" slug={(await params).slug} />
}
