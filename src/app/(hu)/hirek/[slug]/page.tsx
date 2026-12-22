import { postParams, postRoute } from '@/components/views'

const { Page, meta } = postRoute('hu')

export default Page
export const generateMetadata = meta
export const generateStaticParams = () => postParams('hu')
export const dynamicParams = false
