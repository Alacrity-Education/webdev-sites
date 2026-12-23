import { routesFor } from '@/site/routes'

const { Page, ...routes } = routesFor('ro')

export const dynamicParams = false
export const generateStaticParams = routes.generateStaticParams
export const generateMetadata = routes.generateMetadata
export default Page
