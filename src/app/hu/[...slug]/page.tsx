import { pageRoute } from '@/app/routes'

const route = pageRoute('hu')
export const dynamicParams = false
export const generateStaticParams = route.generateStaticParams
export const generateMetadata = route.generateMetadata
export default route.Page
