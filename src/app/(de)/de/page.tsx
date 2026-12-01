import HomePage from '@/components/pages/HomePage'
import { pageMetadata } from '@/lib/i18n/metadata'

export const metadata = pageMetadata('de', '')

export default function Page() {
  return <HomePage locale="de" />
}
