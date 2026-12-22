import { pageParams, pageRoute } from '@/components/views'

const { Page, meta } = pageRoute('en')

export default Page
export const generateMetadata = meta
export const generateStaticParams = () => pageParams('en')
export const dynamicParams = false
