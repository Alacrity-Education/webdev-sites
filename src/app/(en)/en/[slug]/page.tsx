import { innerPages } from '@/components/Inner'

const { params, Page, metadata } = innerPages('en')

export const dynamicParams = false
export const generateStaticParams = params
export const generateMetadata = metadata
export default Page
