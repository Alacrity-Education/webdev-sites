import { TopicPage } from '@/components/Parts'
import { getTopics } from '@/site/data'
import { meta } from '@/site/meta'

export const dynamicParams = false
export const generateStaticParams = async () => (await getTopics('colectii')).map(({ slug }) => ({ slug }))
type Props = { params: Promise<{ slug: string }> }
const find = async (p: Props['params']) => {
  const [topics, { slug }] = await Promise.all([getTopics('colectii'), p])
  return { topics, topic: topics.find((t) => t.slug === slug)! }
}
export const generateMetadata = async ({ params }: Props) => {
  const { topic } = await find(params)
  return meta(topic.title, topic.lead)
}

export default async function Page({ params }: Props) {
  const { topics, topic } = await find(params)
  return <TopicPage topic={topic} siblings={topics} base="/colectii" nav="Colecțiile muzeului" up={{ label: 'Colecțiile muzeului', href: '/colectii' }} />
}
