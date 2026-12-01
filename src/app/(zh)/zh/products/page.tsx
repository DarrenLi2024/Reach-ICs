import ProductsPage from '@/components/pages/ProductsPage'
import { pageMetadata } from '@/lib/i18n/metadata'

export const metadata = pageMetadata('zh', 'products')

export default function Page() {
  return <ProductsPage locale="zh" />
}
