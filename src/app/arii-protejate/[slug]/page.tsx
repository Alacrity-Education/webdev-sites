import { Docs, TopicPage } from '@/components/Parts'
import { getDocuments, getTopics } from '@/site/data'
import { meta } from '@/site/meta'

export const dynamicParams = false
export const generateStaticParams = async () => (await getTopics('arii')).map(({ slug }) => ({ slug }))
type Props = { params: Promise<{ slug: string }> }
const find = async (p: Props['params']) => {
  const [topics, { slug }] = await Promise.all([getTopics('arii'), p])
  return { topics, topic: topics.find((t) => t.slug === slug)! }
}
export const generateMetadata = async ({ params }: Props) => {
  const { topic } = await find(params)
  return meta(topic.title, topic.lead)
}

export default async function Page({ params }: Props) {
  const [{ topics, topic }, docs] = await Promise.all([find(params), getDocuments()])
  return (
    <TopicPage topic={topic} siblings={topics} base="/arii-protejate" nav="Arii protejate" up={{ label: 'Arii protejate', href: '/arii-protejate' }}>
      {topic.docs && (
        <>
          <h2>Planul de management</h2>
          <Docs docs={docs.management[topic.docs]} />
        </>
      )}
    </TopicPage>
  )
}
