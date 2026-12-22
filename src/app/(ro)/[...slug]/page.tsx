import { pageRoute } from '@/app/routes'

const route = pageRoute('ro')
export const dynamicParams = false
export const generateStaticParams = route.generateStaticParams
export const generateMetadata = route.generateMetadata
export default route.Page
