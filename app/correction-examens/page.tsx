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
  { title: 'Pré-corriger', text: 'Plume analyse les réponses avec un modèle visuel configuré et propose des points selon le barème.' },
  { title: 'Valider et exporter', text: 'L’enseignant vérifie les propositions, ajuste les points et exporte la copie annotée en PDF et les notes en CSV.' },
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
        </div>
        <figure className="rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-xl">
          <Image src="/images/plume/enseignant-correction.webp" alt="Mise en scène fictive : enseignant devant un scanner et un ordinateur qui affiche une copie annotée" width={1120} height={747} priority sizes="(max-width: 1023px) 100vw, 50vw" className="w-full h-auto" />
          <figcaption className="px-4 py-3 text-xs text-slate-500">Illustration du parcours de correction numérique.</figcaption>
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
        <p className="text-xs font-bold text-[#0F766E] tracking-widest uppercase">Étude de cas · Mathématiques</p>
        <h2 className="text-3xl font-bold mt-2 mb-3 text-slate-900">De la copie manuscrite à la correction en rouge</h2>
        <p className="text-slate-600 mb-7">Exercice de dérivation et de fonction réciproque : lecture de la copie, vérification du raisonnement, commentaires par question et notation selon un barème.</p>
        <div className="grid lg:grid-cols-[1fr_1.08fr] gap-8 items-start">
          <figure className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
              <span className="text-sm font-bold text-slate-800">Copie manuscrite numérisée</span>
              <a href="/images/plume/copie-derivation.webp" target="_blank" rel="noopener noreferrer" className="text-xs text-[#002FA7] font-semibold hover:underline">Agrandir la copie</a>
            </div>
            <div className="relative aspect-[922/1350] overflow-hidden">
              <Image src="/images/plume/copie-derivation.webp" alt="Copie manuscrite anonymisée : étude de la fonction f(x) = x³ − 3x − 3, dérivée, tableau de variation et théorème des valeurs intermédiaires" width={922} height={2048} sizes="(max-width: 1023px) 100vw, 50vw" className="absolute left-0 top-[-18.9%] w-full h-auto" />
              <span className="absolute right-3 top-[39%] bg-white/95 border border-red-200 rounded-lg px-2.5 py-1 text-xs font-bold text-red-700 shadow-sm">Q1 ✓</span>
              <span className="absolute right-3 top-[71%] bg-white/95 border border-red-200 rounded-lg px-2.5 py-1 text-xs font-bold text-red-700 shadow-sm">Q2 à compléter</span>
            </div>
            <figcaption className="p-4 text-xs text-slate-500">Copie anonymisée fournie pour démonstration.</figcaption>
          </figure>
          <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-7 shadow-sm space-y-5">
            <header>
              <span className="text-xs font-bold uppercase tracking-widest text-red-700">Correction proposée</span>
              <h3 className="font-bold text-2xl text-slate-900 mt-2">Étude de la fonction f</h3>
              <p className="mt-2 text-slate-700 font-semibold">f(x) = x³ − 3x − 3, sur I = [1 ; +∞[</p>
              <p className="text-sm text-slate-500 mt-1">Barème illustratif sur 20, limité aux deux réponses visibles.</p>
            </header>
            <article className="rounded-xl border border-slate-200 p-4">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <h4 className="font-bold text-slate-900">Q1 · Fonction réciproque</h4><span className="rounded-lg bg-red-50 px-3 py-1 text-red-700 font-bold">10 / 10</span>
              </div>
              <p className="mt-3 text-slate-600 text-sm">f est continue sur I et f′(x) = 3x² − 3. Comme f′(x) &gt; 0 pour x &gt; 1, f est strictement croissante sur I.</p>
              <p className="mt-2 text-slate-600 text-sm">f(1) = −5 et lim<sub>x → +∞</sub> f(x) = +∞. Donc f admet une réciproque définie sur J = [−5 ; +∞[.</p>
              <p className="mt-3 border-l-2 border-red-500 pl-3 text-sm font-semibold text-red-700">✓ Bonne démarche : dérivée, variations et image de l’intervalle correctes.</p>
              <p className="mt-2 text-xs text-slate-500">Continuité 2 pts · dérivée 3 pts · variations 2 pts · réciproque et J 3 pts.</p>
            </article>
            <article className="rounded-xl border border-red-200 p-4 bg-red-50/30">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <h4 className="font-bold text-slate-900">Q2 · Existence et unicité d’une racine</h4><span className="rounded-lg bg-red-100 px-3 py-1 text-red-700 font-bold">6 / 10</span>
              </div>
              <p className="mt-3 text-slate-600 text-sm">La copie établit la continuité et la croissance stricte, et utilise l’image J pour justifier l’existence d’une racine unique sur I.</p>
              <p className="mt-3 border-l-2 border-red-500 pl-3 text-sm font-semibold text-red-700">À compléter : calculer f(2) = −1 et f(3) = 15. Le changement de signe justifie l’encadrement demandé.</p>
              <p className="mt-2 text-slate-600 text-sm">Par le théorème des valeurs intermédiaires et la stricte croissance sur [2 ; 3], f(x) = 0 admet une unique solution α avec 2 &lt; α &lt; 3.</p>
              <p className="mt-2 text-xs text-slate-500">Continuité et monotonie 4 pts · existence/unicité sur I 2 pts · justification de l’encadrement 4 pts.</p>
            </article>
            <div className="flex justify-between items-center bg-slate-900 rounded-xl px-5 py-4 text-white">
              <div><span className="font-semibold">Note de démonstration</span><p className="text-xs text-slate-300 mt-1">10 + 6 points · barème proposé</p></div>
              <strong className="text-3xl text-white">16 / 20</strong>
            </div>
            <p className="text-xs text-slate-500">La question 3, barrée et incomplète, n’entre pas dans ce barème. L’enseignant valide la note.</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-12">
        <h2 className="text-3xl font-bold mb-6 text-slate-900">Une solution pour les établissements et les enseignants</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            ['Enseignants et formateurs', 'Préparez les annotations, vérifiez les réponses et calculez les totaux à partir du barème.'],
            ['Écoles, collèges et lycées', 'Centralisez la correction numérique des contrôles et des évaluations écrites.'],
            ['Universités et centres de formation', 'Organisez la correction d’épreuves écrites et la préparation de relevés de notes.'],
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
          <p className="text-slate-600 mb-6 max-w-3xl">Le correcteur intelligent Plume repose sur un scan lisible et un barème de référence. Découvrez trois contextes d’évaluation :</p>
          <div className="grid md:grid-cols-3 gap-4">
            <article className="bg-white border border-slate-200 rounded-xl p-5">
              <h3 className="font-bold text-[#002FA7] text-lg">Devoirs surveillés et contrôles scolaires</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Au collège ou au lycée, importez les copies papier numérisées en PDF. Vérifiez les calculs, les unités et les réponses courtes conformément aux consignes de l’enseignant.</p>
            </article>
            <article className="bg-white border border-slate-200 rounded-xl p-5">
              <h3 className="font-bold text-[#002FA7] text-lg">Examens universitaires et réponses ouvertes</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">À la faculté ou en école supérieure, utilisez la grille d’évaluation pour relire les propositions de points question par question. Vérifiez les réponses complexes et les formules dans le même espace de correction.</p>
            </article>
            <article className="bg-white border border-slate-200 rounded-xl p-5">
              <h3 className="font-bold text-[#002FA7] text-lg">BTS et formation professionnelle</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Pour un devoir de mathématiques, de sciences ou de technologie, préparez des annotations et exportez le PDF corrigé ainsi que le tableau des notes en CSV après validation du formateur.</p>
            </article>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-slate-600">Le logiciel peut aussi relire les chiffres déjà inscrits en rouge sur une copie corrigée et calculer le total des points confirmés. La reconnaissance d’écriture manuscrite (OCR et analyse visuelle) facilite la lecture des réponses numérisées.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-9">
        <h2 className="text-2xl font-bold mb-5">Questions fréquentes</h2>
        <div className="space-y-3">
          {[
            ['Plume remplace-t-il l’enseignant ?', 'Plume automatise les tâches de préparation, de lecture et de calcul. Le formateur garde la validation des notes.'],
            ['Peut-on corriger des réponses manuscrites ?', 'Oui. Un modèle visuel local compatible propose des transcriptions, commentaires et points selon le barème.'],
            ['Comment numériser et corriger des copies d’examens PDF ?', 'Scannez les feuilles ou importez les PDF de vos évaluations écrites. Définissez les questions et le barème, vérifiez les annotations et les notes proposées, puis exportez un PDF corrigé et un relevé CSV.'],
            ['Peut-on utiliser Plume dans une école privée ou une université au Maroc ?', 'Oui. Nous définissons le périmètre de la démonstration selon les matières, les langues, le volume de copies et les équipements disponibles.'],
            ['Les données sont-elles synchronisées entre appareils ?', 'La version actuelle conserve les copies sur l’appareil utilisé. L’application Windows, la version Android de test et la version web ne synchronisent pas leurs copies. Les fonctions IA nécessitent une configuration compatible.'],
            ['Comment tester la solution dans notre établissement ?', 'Demandez une démonstration pour découvrir le parcours de correction, le barème, les annotations et les exports.'],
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
          <p className="mt-4 text-sm">موجه للمدارس الخاصة والثانويات والجامعات ومراكز التكوين المهني بالمغرب. الأستاذ يصادق على النقط النهائية.</p>
          <Link href={requestLink} className="mt-5 inline-flex rounded-xl bg-[#002FA7] px-5 py-3 font-semibold text-white hover:bg-[#1E40AF]">طلب عرض توضيحي للبرنامج</Link>
          <p className="mt-2 text-xs text-slate-500">يرجى عدم إرسال أوراق امتحانات حقيقية أو بيانات شخصية للطلاب عبر استمارة الاتصال.</p>
        </section>
        <section lang="en" className="mt-5 text-sm text-slate-600">
          <h2 className="font-bold text-lg text-slate-900">AI-assisted exam paper grading for educators in Morocco</h2>
          <p className="mt-2">Plume helps teachers, schools and university staff digitise handwritten exam papers, review suggested scores against a grading rubric, and export annotated PDFs and teacher-validated results. Teachers retain control of final marks.</p>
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
