import { pageMeta } from '@/lib/meta'
import { keyOf, slugs } from '@/lib/routes'
import { render } from '@/views'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => slugs('hu')
export const generateMetadata = async ({ params }: Args) => pageMeta('hu', keyOf('hu', (await params).slug))
export default async function Page({ params }: Args) {
  return render('hu', keyOf('hu', (await params).slug))
}
