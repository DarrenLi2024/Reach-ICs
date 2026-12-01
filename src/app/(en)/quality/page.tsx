import QualityPage from '@/components/pages/QualityPage'
import { pageMetadata } from '@/lib/i18n/metadata'

export const metadata = pageMetadata('en', 'quality')

export default function Page() {
  return <QualityPage locale="en" />
}
