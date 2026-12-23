import { VIEWS } from '@/components/views'
import { slugs } from '@/lib/i18n'
import { pageMetadata } from '@/lib/meta'

type Props = { params: Promise<{ slug: string }> }
const find = (slug: string) => slugs('hu').find((s) => s.slug === slug)!.page

export const dynamicParams = false
export const generateStaticParams = () => slugs('hu').map(({ slug }) => ({ slug }))
export const generateMetadata = async ({ params }: Props) => pageMetadata('hu', find((await params).slug))

export default async function Page({ params }: Props) {
  const View = VIEWS[find((await params).slug)]
  return <View lang="hu" />
}
