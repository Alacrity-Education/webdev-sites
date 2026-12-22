import { homeRoute } from '@/app/routes'

const route = homeRoute('ro')
export const generateMetadata = route.generateMetadata
export default route.Page
