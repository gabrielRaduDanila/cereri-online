import type { Metadata } from 'next'
import Link from 'next/link'
import { getArticol } from '@/lib/articole'
import { buildArticleJsonLd } from '@/lib/structured-data'

const meta = getArticol('venitul-minim-de-incluziune-vmi-cine-beneficiaza')!

export const metadata: Metadata = {
  title: `${meta.titlu} | Cereri Online`,
  description: meta.descriere,
  alternates: { canonical: `/blog/${meta.slug}` },
  openGraph: {
    title: meta.titlu,
    description: meta.descriere,
    type: 'article',
    publishedTime: meta.dataPublicare,
    url: `https://model-cerere.ro/blog/${meta.slug}`,
  },
}

const intrebariFrecvente = [
  {
    intrebare: 'Pot beneficia de ambele componente ale VMI?',
    raspuns:
      'Da, dacă îndeplinești condițiile pentru fiecare. Ajutorul de incluziune și Sprijinul pentru familia cu copii se cumulează — se depune o singură cerere, se face o singură plată lunară, dar cuantumul total e suma celor două componente. Sursa oficială ANPIS confirmă: „Cuantumul VMI total este egal cu suma dintre cuantumul componentei de incluziune și cuantumul componentei de ajutor pentru familia cu copii".',
  },
  {
    intrebare: 'Ce se întâmplă dacă venitul meu e doar puțin peste prag?',
    raspuns:
      'Pragurile sunt limite stricte — nu există indemnizație parțială la depășire. Dacă venitul net pe membru de familie e 400 lei (cu 7 lei peste pragul de 393), nu primești nimic pe componenta de incluziune. Dar poți depune cerere pentru familia cu copii dacă venitul e sub 998 lei/membru. Verifică exact pe calculatorul oficial de pe site-ul ANPIS, nu estima din memorie.',
  },
  {
    intrebare: 'Alocația de stat sau bursele copiilor contează la calculul venitului?',
    raspuns:
      'Nu. Legea 196/2016 exclude expres din calculul venitului net: alocația de stat pentru copii (Legea 61/1993), bursele de studii, sumele din activitatea de zilier (Legea 52/2011), ajutorul pentru încălzire, stimulentul educațional și alte categorii enumerate. Doar veniturile din muncă salarizată, PFA, pensii și chirii intră în calcul.',
  },
  {
    intrebare: 'Ce documente am nevoie pentru dosar?',
    raspuns:
      'Cererea tip, actul de identitate al tuturor membrilor familiei, certificatele de naștere ale copiilor, documentele care atestă veniturile (adeverințe salariu, decizii de pensie, extrase de cont), dovada domiciliului, declarațiile pe propria răspundere privind bunurile deținute. Lista completă este la primăria unde depui dosarul — poate varia ușor cu situația specifică (persoană cu dizabilitate, etc.).',
  },
  {
    intrebare: 'Trebuie să-mi caut activ un loc de muncă?',
    raspuns:
      'Da, pentru componenta de incluziune. Persoanele apte de muncă din familia beneficiară au obligația să se înregistreze la AJOFM și să accepte ofertele de muncă potrivite. Refuzul unei oferte de angajare corespunzătoare atrage sistarea indemnizației. Excepțiile: persoane peste 65 ani, cu handicap, mame cu copii sub 2 ani, bolnavi cronici.',
  },
]

export default function ArticolVMI() {
  const jsonLd = buildArticleJsonLd(
    meta,
    intrebariFrecvente,
    'Venitul Minim de Incluziune'
  )

  return (
    <div className="max-w-3xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="text-sm text-slate-500 mb-4">
        <Link href="/" className="hover:text-blue-700">
          Acasă
        </Link>
        {' › '}
        <Link href="/blog" className="hover:text-blue-700">
          Blog
        </Link>
        {' › '}
        <span className="text-slate-700">Venitul Minim de Incluziune</span>
      </nav>

      <article className="space-y-6">
        <header>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
            {meta.titlu}
          </h1>
          <div className="mt-3 text-sm text-slate-500">
            {new Date(meta.dataPublicare).toLocaleDateString('ro-RO', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}{' '}
            · {meta.timpCitire}
          </div>
        </header>

        <p className="text-lg text-slate-700 leading-relaxed">
          Venitul Minim de Incluziune (VMI) este programul care, din 2024, a
          înlocuit ajutorul social (fostul VMG — Venit Minim Garantat) și
          alocația pentru susținerea familiei. E reglementat de Legea
          196/2016 și reformat prin modificări ulterioare, având ca obiectiv
          nu doar sprijin financiar, ci un pachet integrat de măsuri de
          incluziune. Iată cine beneficiază, cum se calculează cuantumul și
          cum se depune dosarul — pe baza datelor oficiale publicate de
          Agenția Națională pentru Plăți și Inspecție Socială (ANPIS).
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Două componente — care pot fi cumulate
        </h2>
        <p className="text-slate-700 leading-relaxed">
          VMI nu este un singur ajutor, ci un program cu două componente
          distincte, care pot fi acordate separat sau împreună:
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>1. Sprijinul pentru incluziune</strong> — are ca scop
          prevenirea și combaterea sărăciei și a riscului de excluziune
          socială. Această componentă înlocuiește ajutorul social acordat
          anterior pentru asigurarea venitului minim garantat.
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>2. Sprijinul pentru familia cu copii</strong> — se acordă
          familiilor cu copii aflați în întreținere, cu vârsta de până la 18
          ani, având ca scop prevenirea sărăciei și încurajarea participării
          copiilor la educație. Această componentă înlocuiește alocația
          pentru susținerea familiei.
        </p>
        <p className="text-slate-700 leading-relaxed">
          O persoană sau familie poate primi o singură componentă sau pe
          ambele cumulate, în funcție de nivelul venitului, componența
          familiei, vârsta membrilor și participarea copiilor la educație.
          Se depune o singură cerere pentru ambele componente — plata e
          lunară, cumulată.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Pragurile de eligibilitate (conform ANPIS)
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Pragurile de venit net care dau dreptul la cele două componente,
          așa cum sunt publicate pe site-ul ANPIS:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          <li>
            <strong>Ajutorul de incluziune:</strong> venitul net maxim trebuie
            să fie de <strong>393 lei/lună/membru de familie</strong>, sau{' '}
            <strong>572 lei/lună</strong> în cazul persoanei singure cu
            vârsta de cel puțin 65 de ani.
          </li>
          <li>
            <strong>Sprijinul pentru familia cu copii:</strong> venitul net
            maxim trebuie să fie de <strong>998 lei/lună/membru de familie</strong>.
          </li>
        </ul>
        <p className="text-slate-700 leading-relaxed">
          Pragurile se actualizează periodic prin hotărâri de guvern — verifică
          valoarea curentă pe{' '}
          <a
            href="https://www.mmanpis.ro/venitul-minim-de-incluziune/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:underline"
          >
            mmanpis.ro/venitul-minim-de-incluziune
          </a>{' '}
          înainte să depui dosarul.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Cum se calculează cuantumul
        </h2>
        <p className="text-slate-700 leading-relaxed">
          <strong>Ajutorul de incluziune:</strong> cuantumul reprezintă
          diferența dintre pragul maxim prevăzut de lege (393 lei/membru,
          respectiv 572 lei pentru persoana singură peste 65 ani) și venitul
          net ajustat, calculat conform legii.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Exemplu: o familie de 3 persoane cu venit total net de 600 lei/lună
          are venit pe membru de 200 lei. Pragul e 393 lei/membru. Diferența:
          (393 - 200) × 3 membri = 579 lei cuantum ajutor de incluziune.
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>Sprijinul pentru familia cu copii:</strong> cuantumul este
          stabilit în funcție de nivelul venitului lunar al familiei și numărul
          copiilor aflați în întreținere. Formula exactă e în anexa Legii
          196/2016; pentru calculul concret al situației tale, folosește
          calculatorul oficial de pe site-ul ANPIS sau cere consilierul de
          la primărie.
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>Regulă de minim</strong> (sursă ANPIS): „Dacă din calcul
          rezultă o sumă mai mică de 50 de lei, atunci se acordă 50 de lei".
          Beneficiile mai mici de acest prag se rotunjesc la 50 lei.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Ce venituri intră în calcul — și ce NU
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Confuzia principală: unele venituri nu se contabilizează. Legea
          196/2016 exclude expres din calculul venitului net:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          <li>
            Prestațiile sociale conform Legii 448/2006 (protecția și
            promovarea drepturilor persoanelor cu handicap)
          </li>
          <li>
            Alocația de stat pentru copii (Legea 61/1993)
          </li>
          <li>
            Burse sau alte forme de sprijin financiar pentru susținerea
            educației
          </li>
          <li>
            Sumele din activitatea de zilier (Legea 52/2011)
          </li>
          <li>
            Sumele primite ca urmare a participării la programe de formare
            profesională
          </li>
          <li>
            Stimulentul educațional (Legea 248/2015)
          </li>
          <li>
            Ajutorul pentru încălzirea locuinței și suplimentul pentru
            energie (Legea 226/2021)
          </li>
          <li>
            Indemnizația lunară de hrană (Legea 584/2002)
          </li>
          <li>
            Sume primite ocazional de la persoane fizice sau juridice
          </li>
        </ul>
        <p className="text-slate-700 leading-relaxed">
          Contează la calcul: salariile, veniturile din PFA sau activități
          independente, pensiile, chiriile încasate, dividendele, dobânzile
          bancare, veniturile din agricultură declarate.
        </p>

        <div className="bg-blue-700 text-white rounded-lg p-5 my-4">
          <p className="font-semibold mb-2">
            🚀 Generează cererea de VMI
          </p>
          <p className="text-sm text-blue-50 mb-3">
            Model universal de cerere către primărie — completezi datele
            tale, obiectul (solicitare VMI pentru componenta X), semnezi cu
            mouse-ul. Nu înlocuiește formularul tip al primăriei, dar ajută
            când acesta nu e disponibil sau când formulezi o cerere adițională.
          </p>
          <Link
            href="/cereri/cerere-generala"
            className="inline-block bg-white text-blue-700 font-medium px-4 py-2 rounded-md hover:bg-slate-100 transition"
          >
            Deschide generatorul →
          </Link>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Procedura — unde și cum se depune cererea
        </h2>
        <p className="text-slate-700 leading-relaxed">
          VMI se acordă în baza unui dosar care se depune la{' '}
          <strong>primăria din raza teritorială a domiciliului</strong> sau
          reședinței titularului. Nu la AJPIS, nu la DGASPC, nu la Casa de
          Pensii — primăria e autoritatea competentă pentru evaluarea
          inițială a dosarului.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Primăria preia cererea, verifică documentele, transmite dosarul
          către AJPIS județeană (Agenția Județeană pentru Plăți și Inspecție
          Socială), care face evaluarea finală și decide acordarea. Plata se
          face lunar prin virament bancar sau mandat poștal.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Documentele uzuale pentru dosar:
        </p>
        <ol className="list-decimal pl-6 space-y-2 text-slate-700">
          <li>
            Cerere tip (se obține de la primărie sau de pe site-ul ANPIS)
          </li>
          <li>
            Acte de identitate pentru toți membrii familiei (original + copie)
          </li>
          <li>
            Certificate de naștere pentru copii
          </li>
          <li>
            Documente care atestă veniturile: adeverințe salariu, decizii de
            pensie, extrase de cont, declarații de venit la ANAF
          </li>
          <li>
            Dovada domiciliului
          </li>
          <li>
            Declarație pe propria răspundere privind bunurile deținute
          </li>
          <li>
            Pentru copii: dovada școlarizării (adeverință de la școală)
          </li>
          <li>
            Pentru persoanele cu dizabilități: certificat de încadrare în
            grad de handicap
          </li>
        </ol>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Obligațiile beneficiarilor
        </h2>
        <p className="text-slate-700 leading-relaxed">
          VMI nu e venit pasiv. Beneficiarii au obligații active care, dacă
          nu sunt respectate, atrag sistarea plăților:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          <li>
            <strong>Persoanele apte de muncă</strong> din familia beneficiară
            se înregistrează la AJOFM ca persoane în căutarea unui loc de
            muncă și acceptă ofertele potrivite
          </li>
          <li>
            <strong>Copiii de vârstă școlară</strong> trebuie să frecventeze
            regulat școala — absențele nemotivate peste pragul legal atrag
            reducerea sau sistarea componentei pentru familia cu copii
          </li>
          <li>
            <strong>Comunicarea modificărilor</strong> privind veniturile,
            componența familiei sau alte situații — în maxim 15 zile de la
            producere
          </li>
          <li>
            <strong>Participarea</strong> la activități de incluziune socială
            organizate de autoritatea locală (cursuri, programe de calificare)
          </li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Excepții de la obligația de înregistrare la AJOFM
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Obligația de a căuta activ un loc de muncă nu se aplică:
          persoanelor peste 65 ani, mamelor cu copii sub 2 ani (3 ani pentru
          copil cu dizabilități), persoanelor cu dizabilitate care le fac
          inapte de muncă, bolnavilor cronici cu dosar medical, elevilor și
          studenților de până la 26 ani.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Pachet integrat — nu doar bani
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Un element des ignorat: VMI nu se rezumă la plata lunară. Conform
          ANPIS, programul „conține un pachet integrat de măsuri de sprijin
          în domenii-cheie" — accesul la servicii sociale, medicale, de
          educație, formare profesională, locuire socială. Cererea de VMI
          deschide accesul la aceste servicii adiționale, chiar dacă nu se
          primește cuantum cash (de exemplu, pentru familii cu venit ușor
          peste prag care accesează doar serviciile).
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Întrebări frecvente
        </h2>
        <div className="space-y-6">
          {intrebariFrecvente.map((q, i) => (
            <div key={i}>
              <h3 className="text-lg font-semibold text-slate-900">
                {q.intrebare}
              </h3>
              <p className="mt-2 text-slate-700 leading-relaxed">{q.raspuns}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Surse oficiale
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          <li>
            <strong>Legea nr. 196/2016 privind venitul minim de incluziune</strong>{' '}
            — text integral pe{' '}
            <a
              href="https://legislatie.just.ro/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 hover:underline"
            >
              legislatie.just.ro
            </a>
          </li>
          <li>
            <strong>
              Agenția Națională pentru Plăți și Inspecție Socială (ANPIS)
            </strong>{' '}
            — pagina oficială VMI:{' '}
            <a
              href="https://www.mmanpis.ro/venitul-minim-de-incluziune/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 hover:underline"
            >
              mmanpis.ro/venitul-minim-de-incluziune
            </a>{' '}
            (sursa primară pentru cifrele din acest articol)
          </li>
          <li>
            <strong>Ministerul Muncii — HUB de servicii</strong>:{' '}
            <a
              href="https://mmuncii.gov.ro/servicii-digitale-venitul-minim-de-incluziune/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 hover:underline"
            >
              mmuncii.gov.ro
            </a>
          </li>
        </ul>

        <Link
          href="/cereri/cerere-generala"
          className="inline-block bg-blue-700 hover:bg-blue-800 text-white font-medium px-6 py-3 rounded-md transition mt-6"
        >
          Generează cererea de VMI →
        </Link>

        <hr className="border-slate-200 my-8" />

        <p className="text-sm text-slate-500">
          <strong>Notă:</strong> Articolul prezintă cadrul general al
          Venitului Minim de Incluziune pe baza informațiilor publicate
          oficial de ANPIS (mmanpis.ro). Pragurile de venit și formulele de
          calcul se actualizează periodic prin hotărâri de guvern — verifică
          valorile curente înainte de depunerea dosarului, pe calculatorul
          oficial sau la primărie. Pentru situații atipice (persoane fără
          act de identitate, familii cu moșteniri în curs, situații medicale
          complexe), consultarea asistentului social de la primărie rămâne
          recomandată. Articolul nu înlocuiește consultanța personalizată.
        </p>
      </article>
    </div>
  )
}
