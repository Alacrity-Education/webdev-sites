import { innerPages } from '@/components/routes'

const route = innerPages('it')
export const dynamicParams = false
export const generateStaticParams = route.generateStaticParams
export const generateMetadata = route.generateMetadata
export default route.Page
