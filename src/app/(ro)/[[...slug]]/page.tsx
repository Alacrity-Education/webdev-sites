import { render, routeMeta, routes } from '@/site/routes'

type Props = { params: Promise<{ slug?: string[] }> }

export const dynamicParams = false
export const generateStaticParams = () => routes('ro')
export const generateMetadata = async ({ params }: Props) => routeMeta('ro', (await params).slug)

export default async function Page({ params }: Props) {
  return render('ro', (await params).slug)
}
