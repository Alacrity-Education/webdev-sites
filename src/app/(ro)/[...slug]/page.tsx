import { innerPages } from '@/components/routes'

const route = innerPages('ro')
export const dynamicParams = false
export const generateStaticParams = route.generateStaticParams
export const generateMetadata = route.generateMetadata
export default route.Page
