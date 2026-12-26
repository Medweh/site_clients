import Image from 'next/image'
import Link from 'next/link'

const offers = {
  riad: {
    title: 'Logiciel de gestion pour riads et maisons d’hôtes',
    alt: 'Planning des séjours sur un ordinateur dans le patio d’un riad',
    text: 'Une demande arrive sur WhatsApp pendant que vous accueillez des voyageurs ? Vérifiez les nuits libres, bloquez la chambre et notez l’acompte sur un seul planning.',
    page: '/riad', action: 'Voir le planning du riad', service: 'riad',
  },
  gmao: {
    title: 'GMAO 4.0 sur mesure',
    alt: 'Technicien consultant sa tablette dans une station de pompage',
    text: 'Une pompe tombe en panne ? Retrouvez ses dernières interventions, affectez la réparation à un technicien et suivez les pièces utilisées depuis sa fiche équipement.',
    page: '/gmao', action: 'Découvrir la GMAO', service: 'gmao',
  },
  hotel: {
    title: 'Logiciel de gestion hôtelière',
    alt: 'Réceptionniste devant le tableau des arrivées d’un hôtel',
    text: 'À la relève, la réception retrouve les arrivées du soir, les chambres à préparer et les soldes à encaisser. Au départ, elle édite la facture du séjour.',
    page: '/hotel', action: 'Voir les outils de réception', service: 'hotel',
  },
  reservation: {
    title: 'Site web et moteur de réservation directe',
    alt: 'Sélection des dates de séjour sur le site mobile d’une maison d’hôtes',
    text: 'Sur son téléphone, le voyageur compare les chambres, choisit ses dates et envoie sa demande. Vous vérifiez les disponibilités avant de confirmer le séjour.',
    page: '/riad#reservation', action: 'Voir le parcours de réservation', service: 'reservation',
  },
}

type Offer = keyof typeof offers

export default function Offers({ focus }: { focus?: Offer }) {
  const keys: Offer[] = focus ? [focus] : ['riad', 'gmao', 'hotel', 'reservation']
  return (
    <section aria-label="Offres sur mesure" className="max-w-6xl mx-auto px-4 mb-16">
      {!focus && <h2 className="text-3xl font-bold text-slate-900 mb-7">Offres pour l’hôtellerie et la maintenance au Maroc</h2>}
      <div className={focus ? '' : 'grid gap-6 md:grid-cols-2'}>
        {keys.map(key => {
          const item = offers[key]
          const Heading = focus ? 'h2' : 'h3'
          return (
            <article key={key} className={'overflow-hidden bg-white border border-slate-200 rounded-2xl shadow-sm ' + (focus ? 'grid md:grid-cols-2 items-center' : 'flex flex-col')}>
              <Image src={'/images/offre-' + key + '.webp'} alt={item.alt} width={720} height={480} unoptimized className={'object-cover w-full ' + (focus ? 'h-full max-h-96' : 'aspect-[16/9]')} />
              <div className="flex flex-col flex-1 p-6 gap-4">
                <Heading className="font-bold text-xl text-slate-900">{item.title}</Heading>
                <p className="text-slate-600 leading-relaxed">{item.text}</p>
                <Link className="mt-auto font-semibold text-[#002FA7] hover:underline" href={focus ? '/contact?service=' + item.service : item.page}>
                  {focus ? 'Demander un devis personnalisé' : item.action} →
                </Link>
              </div>
            </article>
          )
        })}
      </div>
      <p className="text-xs text-slate-500 mt-3">Illustrations générées par IA. Les interfaces sont proposées à titre indicatif.</p>
    </section>
  )
}
