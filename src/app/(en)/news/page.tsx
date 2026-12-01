import NewsPage from '@/components/pages/NewsPage'
import { pageMetadata } from '@/lib/i18n/metadata'

export const metadata = pageMetadata('en', 'news')

export default function Page() {
  return <NewsPage locale="en" />
}
