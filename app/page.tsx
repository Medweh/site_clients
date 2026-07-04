import { createSeoMetadata } from '@/lib/seo'
import Home from './home-client'

export const metadata = createSeoMetadata({
  title: 'DigitalService | Ingénierie & Solutions Digitales Premium',
  description:
    'Ingénieur développeur spécialisé en applications métiers, supervision industrielle et solutions digitales sur mesure au Maroc.',
  path: '/',
})

export default function Page() {
  return <Home />
}
