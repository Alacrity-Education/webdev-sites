import { pageParams, pageRoute } from '@/components/views'

const { Page, meta } = pageRoute('ro')

export default Page
export const generateMetadata = meta
export const generateStaticParams = () => pageParams('ro')
export const dynamicParams = false
