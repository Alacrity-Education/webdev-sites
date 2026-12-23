import { pageMeta } from '@/lib/meta'
import { keyOf, slugs } from '@/lib/routes'
import { render } from '@/views'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => slugs('ro')
export const generateMetadata = async ({ params }: Args) => pageMeta('ro', keyOf('ro', (await params).slug))
export default async function Page({ params }: Args) {
  return render('ro', keyOf('ro', (await params).slug))
}
