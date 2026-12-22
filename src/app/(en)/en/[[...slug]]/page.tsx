import { render, routeMeta, routes } from '@/site/routes'

type Props = { params: Promise<{ slug?: string[] }> }

export const dynamicParams = false
export const generateStaticParams = () => routes('en')
export const generateMetadata = async ({ params }: Props) => routeMeta('en', (await params).slug)

export default async function Page({ params }: Props) {
  return render('en', (await params).slug)
}
