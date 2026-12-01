import ProductsPage from '@/components/pages/ProductsPage'
import { pageMetadata } from '@/lib/i18n/metadata'

export const metadata = pageMetadata('en', 'products')

export default function Page() {
  return <ProductsPage locale="en" />
}
