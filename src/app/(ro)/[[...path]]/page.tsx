import { pagesOf } from '@/site/render'

const { params, metadata, Page } = pagesOf('ro')

export const dynamicParams = false
export const generateStaticParams = params
export const generateMetadata = metadata
export default Page
