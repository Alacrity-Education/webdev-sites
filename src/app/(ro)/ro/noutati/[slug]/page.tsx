import { postParams, postRoute } from '@/components/views'

const { Page, meta } = postRoute('ro')

export default Page
export const generateMetadata = meta
export const generateStaticParams = () => postParams('ro')
export const dynamicParams = false
