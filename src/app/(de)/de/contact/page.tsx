import ContactPage from '@/components/pages/ContactPage'
import { pageMetadata } from '@/lib/i18n/metadata'

export const metadata = pageMetadata('de', 'contact')

export default function Page() {
  return <ContactPage locale="de" />
}
