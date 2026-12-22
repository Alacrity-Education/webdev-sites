import { pageParams, pageRoute } from '@/components/views'

const { Page, meta } = pageRoute('hu')

export default Page
export const generateMetadata = meta
export const generateStaticParams = () => pageParams('hu')
export const dynamicParams = false
