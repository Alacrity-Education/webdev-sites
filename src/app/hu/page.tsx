import { homeRoute } from '@/app/routes'

const route = homeRoute('hu')
export const generateMetadata = route.generateMetadata
export default route.Page
