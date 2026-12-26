import Link from 'next/link'
import Offers from '@/components/offers'
import { createSeoMetadata } from '@/lib/seo'

export const metadata = createSeoMetadata({
  title: 'Logiciel de gestion de riad au Maroc',
  description: 'Gérez les réservations, les acomptes et les disponibilités de votre riad ou maison d’hôtes au Maroc. Ajoutez un moteur de réservation à votre site.',
  path: '/riad',
})

export default function RiadPage() {
  return (
    <div className="py-14 max-w-6xl mx-auto">
      <header className="px-5 max-w-3xl mx-auto text-center mb-10">
        <Link href="/services" className="text-[#002FA7] hover:underline">Tous les services</Link>
        <h1 className="text-3xl md:text-5xl font-extrabold text-gradient my-5">Gérez les réservations de votre riad au Maroc</h1>
        <p className="text-lg text-slate-600">Du premier message au départ du client, partagez le même planning entre la réception et le propriétaire, sur téléphone ou ordinateur.</p>
      </header>
      <Offers focus="riad" />
      <section className="mx-auto max-w-3xl px-5 mb-14">
        <h2 className="text-2xl font-bold mb-4">Exemple de planning pour une maison d’hôtes</h2>
        <p>Le 12 mai, un couple demande deux nuits. La suite Atlas est libre les deux soirs. La chambre Patio ne se libère que le 13.</p>
        <table className="w-full text-sm text-center my-5 border-separate border-spacing-1">
          <caption className="text-left text-slate-600 mb-2">Disponibilités par nuit · exemple fictif</caption>
          <thead><tr><th scope="col">Chambre</th><th scope="col">12 mai</th><th scope="col">13 mai</th><th scope="col">14 mai</th></tr></thead>
          <tbody>
            {['Atlas', 'Patio', 'Jasmin'].map((room, index) => (
              <tr key={room}>
                <th scope="row">{room}</th>
                {[[true,true,false],[false,true,true],[false,false,true]][index].map((free, day) =>
                  <td key={day} className={free ? 'py-3 bg-teal-50 text-teal-900' : 'py-3 bg-orange-50 text-orange-900'}>{free ? 'Libre' : 'Occupée'}</td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        <p>Après confirmation, les nuits des 12 et 13 passent au statut « Occupée ». Pour un séjour de 1 600 DH avec un acompte de 400 DH, la réception voit immédiatement les 1 200 DH restant à encaisser.</p>
      </section>
      <div id="reservation" className="scroll-mt-28"><Offers focus="reservation" /></div>
      <section className="px-5 max-w-3xl mx-auto space-y-4">
        <h2 className="text-2xl font-bold">Comment fonctionne la réservation directe ?</h2>
        <p>Le formulaire transmet les dates, le nombre de voyageurs et la chambre choisie. La demande reste en attente jusqu’à votre validation. Pour une confirmation automatique, il faut définir les règles de disponibilité et vérifier les connexions avec vos plateformes de réservation.</p>
        <p>Pour le devis, indiquez le nombre de chambres, les canaux de réservation utilisés et si vous disposez déjà d’un site web.</p>
        <p lang="en" className="border-l-4 border-teal-600 pl-4"><strong>Riad management software in Morocco.</strong> Track room availability, deposits and outstanding balances. Guests can request a stay directly from your website.</p>
        <Link href="/hotel" className="inline-block font-semibold text-[#002FA7] hover:underline">Voir aussi le logiciel de réception pour hôtels →</Link>
      </section>
    </div>
  )
}
