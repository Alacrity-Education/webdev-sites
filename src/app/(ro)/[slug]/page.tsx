import { innerPages } from '@/components/Inner'

const { params, Page, metadata } = innerPages('ro')

export const dynamicParams = false
export const generateStaticParams = params
export const generateMetadata = metadata
export default Page
