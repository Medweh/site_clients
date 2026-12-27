import Image from 'next/image'
import Link from 'next/link'
import { createSeoMetadata } from '@/lib/seo'

const seo = createSeoMetadata({
  title: 'Correction automatique des copies d’examen au Maroc | Plume',
  description: 'Plume aide les enseignants, écoles et universités au Maroc à corriger des examens manuscrits : OCR, notation par barème, annotations PDF et validation.',
  path: '/correction-examens',
})

export const metadata = {
  ...seo,
  keywords: [
    'correction automatique examens Maroc', 'correction copies manuscrites',
    'logiciel correction copies enseignants', 'correction assistée par IA', 'OCR manuscrit',
    'notation selon barème', 'logiciel évaluation scolaire', 'correction examen universitaire',
    'logiciel pédagogique Maroc', 'correcteur de copies par IA', 'correction de devoirs surveillés',
    'numérisation de copies d’examens PDF', 'correction de réponses ouvertes', 'logiciel de notation scolaire Maroc',
    'correction examens BTS', 'correction d’épreuves universitaires', 'assistant pédagogique enseignant',
    'تصحيح أوراق الامتحانات', 'التصحيح الآلي للامتحانات المغرب', 'تصحيح الاختبارات بالذكاء الاصطناعي',
    'تصحيح الفروض المدرسية', 'برنامج تصحيح أوراق الطلبة', 'قراءة الكتابة اليدوية OCR',
    'حساب النقط حسب سلم التنقيط', 'رقمنة أوراق الامتحانات', 'برنامج مساعد للأساتذة',
    'handwritten exam grading Morocco', 'AI assisted grading for teachers', 'exam paper marking software',
  ],
  openGraph: {
    ...seo.openGraph,
    images: [{ url: '/images/plume/enseignant-correction.webp', width: 1120, height: 747, alt: 'Illustration fictive d’un enseignant qui révise une copie numérisée' }],
  },
}

const requestLink = '/contact?service=correction-examens'
const steps = [
  { title: 'Importer', text: 'Numérisez vos copies papier ou importez les images et PDF déjà disponibles.' },
  { title: 'Définir le barème', text: 'Associez le corrigé de référence et les points attendus pour chaque question.' },
  { title: 'Pré-corriger', text: 'Avec un modèle visuel local configuré, Plume propose des notes et signale les réponses difficiles à lire.' },
  { title: 'Valider et exporter', text: 'L’enseignant vérifie les propositions, ajuste les points et exporte la copie annotée en PDF et les notes en CSV.' },
]

const examples = [
  { question: 'Q1. Calcul : 8 + 5', answer: '13', comment: 'Résultat correct', score: '5 / 5' },
  { question: 'Q2. Calcul : 6 × 3', answer: '18', comment: 'Résultat correct', score: '5 / 5' },
  { question: 'Q3. Calcul : 9 + 8', answer: '16', comment: 'À corriger : 17', score: '0 / 5' },
  { question: 'Q4. Calcul : 15 − 9', answer: '6', comment: 'Résultat correct', score: '5 / 5' },
]

export default function CorrectionExamensPage() {
  return (
    <div className="pb-16">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 md:pt-16 pb-12 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0F766E] bg-teal-50 border border-teal-200 rounded-full px-4 py-2 mb-5">DigitalService · Éducation · Plume</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Correction assistée de <span className="text-[#002FA7]">copies d’examen</span> au Maroc
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Réduisez les tâches répétitives de correction sans perdre votre liberté pédagogique. Plume accompagne la lecture des copies manuscrites, la notation selon votre barème et la préparation des résultats.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={requestLink} className="inline-flex items-center justify-center rounded-xl px-6 py-3.5 bg-[#002FA7] hover:bg-[#1E40AF] text-white font-bold shadow-sm">
              Demander une démonstration
            </Link>
            <a href="#exemple" className="inline-flex items-center justify-center rounded-xl px-6 py-3.5 bg-white border border-slate-200 text-slate-800 font-semibold hover:border-[#002FA7]">Voir un exemple</a>
          </div>
          <p className="mt-3 text-sm text-slate-500">Pour écoles, collèges, lycées, universités, instituts et centres de formation.</p>
          <p className="mt-2 text-xs text-slate-500">Ne transmettez ni copies réelles, ni données d’élèves dans le formulaire de contact.</p>
        </div>
        <figure className="rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-xl">
          <Image src="/images/plume/enseignant-correction.webp" alt="Mise en scène fictive : enseignant devant un scanner et un ordinateur qui affiche une copie annotée" width={1120} height={747} priority sizes="(max-width: 1023px) 100vw, 50vw" className="w-full h-auto" />
          <figcaption className="px-4 py-3 text-xs text-slate-500">Illustration publicitaire créée pour cette présentation. Aucun document réel d’établissement.</figcaption>
        </figure>
      </section>

      <section className="bg-white border-y border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-3">De la copie papier au relevé de notes</h2>
          <p className="text-slate-600 mb-8">La correction assistée par intelligence artificielle vous aide à appliquer un barème cohérent ; vous gardez le dernier mot.</p>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-slate-200 p-6 bg-slate-50">
                <span className="inline-grid place-items-center h-9 w-9 rounded-full bg-[#002FA7] text-white font-bold text-sm">{index + 1}</span>
                <h3 className="mt-4 text-xl font-bold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="exemple" className="scroll-mt-28 max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <p className="text-xs font-bold text-[#0F766E] tracking-widest uppercase">Exemple pédagogique fictif</p>
        <h2 className="text-3xl font-bold mt-2 mb-7 text-slate-900">Reconnaissance manuscrite, annotations rouges et barème</h2>
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <figure className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
            <Image src="/images/plume/copie-fictive-annotee.webp" alt="Illustration fictive d’une feuille de calculs manuscrits corrigée en rouge à côté d’un scanner" width={1120} height={747} sizes="(max-width: 1023px) 100vw, 50vw" className="w-full h-auto" />
            <figcaption className="p-4 text-sm text-slate-500">Mise en scène synthétique, sans copie d’élève ni résultat de test réel.</figcaption>
          </figure>
          <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-7 shadow-sm">
            <h3 className="font-bold text-xl text-slate-900">Exemple de notation sur 20</h3>
            <p className="text-sm text-slate-500 mt-2 mb-5">Exercice inventé de quatre calculs. Les points ci-dessous illustrent le barème, pas une performance mesurée du logiciel.</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse">
                <caption className="sr-only">Barème et exemple fictif de correction</caption>
                <thead className="bg-slate-50 text-slate-600"><tr><th scope="col" className="p-3">Question</th><th scope="col" className="p-3">Réponse</th><th scope="col" className="p-3">Annotation</th><th scope="col" className="p-3 whitespace-nowrap">Points</th></tr></thead>
                <tbody>{examples.map(row => (
                  <tr key={row.question} className="border-b border-slate-100">
                    <th scope="row" className="p-3 font-semibold">{row.question}</th><td className="p-3">{row.answer}</td><td className={row.score === '0 / 5' ? 'p-3 text-red-700' : 'p-3 text-teal-700'}>{row.comment}</td><td className="p-3 whitespace-nowrap font-bold text-red-700">{row.score}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
            <div className="mt-5 flex justify-between items-center bg-teal-50 border border-teal-100 rounded-xl p-4">
              <span className="font-semibold text-teal-900">Total après validation fictive</span><strong className="text-2xl text-teal-900">15 / 20</strong>
            </div>
            <p className="text-sm text-slate-600 mt-4">Une écriture ambiguë doit être relue par le correcteur, jamais transformée automatiquement en zéro.</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-12">
        <h2 className="text-3xl font-bold mb-6 text-slate-900">Une solution pour les établissements et les enseignants</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            ['Enseignants et formateurs', 'Préparez les annotations, vérifiez les réponses et calculez les totaux à partir du barème.'],
            ['Écoles, collèges et lycées', 'Explorez une démarche de correction numérique pour les contrôles et évaluations écrites.'],
            ['Universités et centres de formation', 'Évaluez un pilote sur des examens fictifs avant d’adopter un processus institutionnel.'],
          ].map(([title, text]) => (
            <article key={title} className="bg-white border border-slate-200 rounded-2xl p-6">
              <h3 className="font-bold text-xl text-[#002FA7]">{title}</h3><p className="text-sm text-slate-600 mt-3 leading-relaxed">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-12">
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-9">
          <h2 className="text-3xl font-bold text-slate-900 mb-3">Quels types de copies peut-on préparer pour la correction assistée par IA ?</h2>
          <p className="text-slate-600 mb-6 max-w-3xl">Le correcteur intelligent Plume repose sur un scan lisible et un barème de référence. Voici des situations de démonstration inventées à tester avant un déploiement dans un établissement.</p>
          <div className="grid md:grid-cols-3 gap-4">
            <article className="bg-white border border-slate-200 rounded-xl p-5">
              <h3 className="font-bold text-[#002FA7] text-lg">Devoirs surveillés et contrôles scolaires</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Au collège ou au lycée, importez les copies papier numérisées en PDF. Vérifiez les calculs, les unités et les réponses courtes conformément aux consignes de l’enseignant.</p>
            </article>
            <article className="bg-white border border-slate-200 rounded-xl p-5">
              <h3 className="font-bold text-[#002FA7] text-lg">Examens universitaires et réponses ouvertes</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">À la faculté ou en école supérieure, utilisez la grille d’évaluation pour relire les propositions de points question par question. Les réponses complexes et les formules nécessitent une vérification humaine.</p>
            </article>
            <article className="bg-white border border-slate-200 rounded-xl p-5">
              <h3 className="font-bold text-[#002FA7] text-lg">BTS et formation professionnelle</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Pour un devoir de mathématiques, de sciences ou de technologie, préparez des annotations et exportez le PDF corrigé ainsi que le tableau des notes en CSV après validation du formateur.</p>
            </article>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-slate-600">Le logiciel peut aussi relire les chiffres déjà inscrits en rouge sur une copie corrigée et calculer le total des points confirmés. Le modèle de reconnaissance d’écriture manuscrite (OCR et analyse visuelle) doit être évalué sur les langues, matières et types de documents envisagés.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-9">
        <h2 className="text-2xl font-bold mb-5">Questions fréquentes</h2>
        <div className="space-y-3">
          {[
            ['Plume remplace-t-il l’enseignant ?', 'Non. Plume est un outil d’aide à la correction. Le formateur examine et valide les notes ; aucune précision de reconnaissance manuscrite n’est garantie.'],
            ['Peut-on corriger des réponses manuscrites ?', 'Oui, une configuration avec un modèle visuel local permet de proposer des transcriptions et des points. Les écritures complexes et les réponses incertaines doivent être vérifiées.'],
            ['Comment numériser et corriger des copies d’examens PDF ?', 'Scannez les feuilles ou importez les PDF de vos évaluations écrites. Définissez les questions et le barème, vérifiez les annotations et les notes proposées, puis exportez un PDF corrigé et un relevé CSV.'],
            ['Peut-on utiliser Plume dans une école privée ou une université au Maroc ?', 'Une démonstration sur des documents fictifs permet de vérifier l’adéquation aux contrôles scolaires et examens universitaires. La configuration technique, les langues, le volume de copies et le processus de validation sont à convenir avant un usage réel.'],
            ['Les données sont-elles synchronisées entre appareils ?', 'La version actuelle conserve les copies sur l’appareil utilisé. L’application Windows, la version Android de test et la version web ne synchronisent pas leurs copies. Les fonctions IA nécessitent une configuration compatible.'],
            ['Comment tester la solution dans notre établissement ?', 'Demandez une démonstration sur des documents inventés. Nous définirons ensemble le périmètre, la configuration locale et les exigences de protection des données avant toute utilisation de copies réelles.'],
          ].map(([question, answer]) => (
            <details key={question} className="bg-white border border-slate-200 rounded-xl p-4"><summary className="font-semibold cursor-pointer">{question}</summary><p className="text-sm mt-3 leading-relaxed text-slate-600">{answer}</p></details>
          ))}
        </div>
        <section lang="ar" dir="rtl" className="mt-8 text-slate-700 bg-white rounded-2xl border border-slate-200 p-6 leading-relaxed">
          <h2 className="text-2xl font-bold text-[#002FA7]">برنامج مساعد لتصحيح أوراق الامتحانات في المغرب</h2>
          <p className="mt-3">بلوم (Plume) حل رقمي لمساعدة الأساتذة والمدرسين على تصحيح الفروض المدرسية والاختبارات والامتحانات الجامعية. يعتمد على رقمنة أوراق الامتحانات، والمساعدة في قراءة الإجابات المكتوبة بخط اليد، واقتراح النقط وفق سلم التنقيط.</p>
          <ul className="mt-4 list-disc pr-5 space-y-2 text-sm">
            <li>استيراد أوراق الطلاب الممسوحة ضوئياً أو ملفات PDF ومراجعة الإجابات.</li>
            <li>التصحيح بمساعدة الذكاء الاصطناعي مع نموذج محلي متوافق، وتحديد الإجابات التي تتطلب مراجعة.</li>
            <li>حساب مجموع النقط بعد اعتماد الأستاذ لها، وتصدير الأوراق المصححة والنتائج بصيغة PDF وCSV.</li>
          </ul>
          <p className="mt-4 text-sm">موجه للمدارس الخاصة والثانويات والجامعات ومراكز التكوين المهني بالمغرب. يجب اختبار دقة قراءة الكتابة اليدوية حسب اللغة والمادة قبل اعتماد الأداة؛ الأستاذ هو المسؤول عن المصادقة النهائية على النقط.</p>
          <Link href={requestLink} className="mt-5 inline-flex rounded-xl bg-[#002FA7] px-5 py-3 font-semibold text-white hover:bg-[#1E40AF]">طلب عرض توضيحي للبرنامج</Link>
          <p className="mt-2 text-xs text-slate-500">يرجى عدم إرسال أوراق امتحانات حقيقية أو بيانات شخصية للطلاب عبر استمارة الاتصال.</p>
        </section>
        <section lang="en" className="mt-5 text-sm text-slate-600">
          <h2 className="font-bold text-lg text-slate-900">AI-assisted exam paper grading for educators in Morocco</h2>
          <p className="mt-2">Plume helps teachers, schools and university staff digitise handwritten exam papers, review suggested scores against a grading rubric, and export annotated PDFs and teacher-validated results. Handwriting accuracy depends on the configured vision model and must be evaluated before institutional use.</p>
        </section>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="rounded-3xl bg-[#002FA7] text-white px-7 py-10 md:p-12 text-center">
          <h2 className="text-3xl font-bold">Découvrons votre processus de correction</h2>
          <p className="mt-3 max-w-2xl mx-auto text-blue-100">Indiquez le type d’établissement, les matières, le volume approximatif de copies et les équipements disponibles.</p>
          <Link href={requestLink} className="mt-6 inline-flex bg-white rounded-xl px-6 py-3.5 font-bold text-[#002FA7] hover:bg-blue-50">Demander une démonstration ou un devis</Link>
          <p className="mt-3 text-xs text-blue-100">Merci de ne pas envoyer de copies ni d’informations personnelles d’étudiants.</p>
        </div>
      </section>
    </div>
  )
}
