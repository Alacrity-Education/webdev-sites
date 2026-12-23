import { VIEWS } from '@/components/views'
import { slugs } from '@/lib/i18n'
import { pageMetadata } from '@/lib/meta'

type Props = { params: Promise<{ slug: string }> }
const find = (slug: string) => slugs('en').find((s) => s.slug === slug)!.page

export const dynamicParams = false
export const generateStaticParams = () => slugs('en').map(({ slug }) => ({ slug }))
export const generateMetadata = async ({ params }: Props) => pageMetadata('en', find((await params).slug))

export default async function Page({ params }: Props) {
  const View = VIEWS[find((await params).slug)]
  return <View lang="en" />
}
