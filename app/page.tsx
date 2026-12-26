import { createSeoMetadata } from '@/lib/seo'
import Home from './home-client'

export const metadata = createSeoMetadata({
  title: 'Services digitaux et logiciels sur mesure au Maroc',
  description: 'DigitalService développe des applications métiers, des logiciels de gestion pour hôtels et riads, des solutions GMAO 4.0 et de supervision industrielle au Maroc.',
  path: '/',
})

export default function Page() {
  return <Home />
}
