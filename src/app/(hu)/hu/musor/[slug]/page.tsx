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
    'hu',
    eventPath(slug),
    e.title.hu,
    `${fmtDate(e.sessions[0]!.at, 'hu')}, ${VENUES[e.venue]!.hu}. ${e.lead.hu}`,
    e.poster?.url,
  )
}

export default async function Page({ params }: Args) {
  return <EventPage lang="hu" slug={(await params).slug} />
}
