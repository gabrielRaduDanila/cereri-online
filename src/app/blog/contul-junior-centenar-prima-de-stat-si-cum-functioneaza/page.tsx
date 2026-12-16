import type { Metadata } from 'next'
import Link from 'next/link'
import { getArticol } from '@/lib/articole'
import { buildArticleJsonLd } from '@/lib/structured-data'

const meta = getArticol(
  'contul-junior-centenar-prima-de-stat-si-cum-functioneaza'
)!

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
    intrebare: 'Trebuie să fac cerere la Trezorerie pentru deschiderea contului?',
    raspuns:
      'Nu. Conform normelor publicate de Comisia Națională de Strategie și Prognoză, contul se deschide AUTOMAT pe numele copilului, la unitățile Trezoreriei Statului. Nu e necesară cerere din partea părinților, a reprezentantului legal sau a unui împuternicit. Trebuie doar să verifici coordonatele contului (IBAN) pe site-ul Ministerului Finanțelor Publice și să începi să depui sumele.',
  },
  {
    intrebare: 'Ce se întâmplă dacă depun mai puțin de 1.200 lei într-un an?',
    raspuns:
      'Nu pierzi contul, dar nu primești prima de stat de 600 lei pentru anul respectiv. Dobânda de 3% se aplică în continuare pe soldul contului. Prima de stat se acordă pentru fiecare an în care depunerea atinge pragul de 1.200 lei. Prima anilor cu depuneri mai mici nu se recuperează retroactiv, nici dacă depui mai mult în anii următori.',
  },
  {
    intrebare: 'Pot depune și din partea bunicilor sau rudelor?',
    raspuns:
      'Da. Pagina oficială precizează că depunerile pot fi făcute de reprezentantul legal sau de orice persoană care dorește să contribuie, oricând, în lei. Nu există o limită pe depunător — doar plafonul anual cumulat de 100.000 euro echivalent. Bunicii pot vira prin bancă, mandat poștal sau numerar la casieria Trezoreriei.',
  },
  {
    intrebare:
      'Dacă retrag banii înainte de 18 ani (altfel decât în situații excepționale), ce se întâmplă?',
    raspuns:
      'În regim general, sumele NU pot fi retrase înainte de împlinirea vârstei de 18 ani. Excepțiile sunt limitativ enumerate de lege: cheltuieli medicale pentru tratarea titularului în boli cu risc de deces (infecțioase, rare, oncologice, malformații congenitale, boli hematologice, diabet, accidente domestice, intoxicații), servicii medico-sociale pentru tulburări pervazive de dezvoltare, recuperare psihoneuromotorie, sau decesul titularului. În afara acestor cazuri, retragerea nu e permisă — nici cu penalități.',
  },
  {
    intrebare: 'Banii din cont pot fi folosiți ca garanție pentru un credit?',
    raspuns:
      'Nu. OUG 104/2018 prevede expres că sumele nu pot face obiectul unei tranzacții, nu pot fi cesionate sau gajate, sub sancțiunea nulității actelor respective. Fondurile sunt destinate strict titularului copil, la împlinirea vârstei majoratului. Orice încercare de utilizare ca garanție la bancă e nulă de drept.',
  },
]

export default function ArticolJuniorCentenar() {
  const jsonLd = buildArticleJsonLd(
    meta,
    intrebariFrecvente,
    'Cont Junior Centenar'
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
        <span className="text-slate-700">Cont Junior Centenar</span>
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
          Contul Junior Centenar — denumire oficială „Contul individual de
          economii Junior Centenar" sau programul gROwth — este un program
          guvernamental care îi permite oricărui copil român să economisească
          până la 18 ani, cu o primă de stat de 600 lei pe an și dobândă
          anuală de 3%. Instituit prin OUG 104/2018 și aprobat prin Legea
          155/2019, programul e administrat de Comisia Națională de
          Strategie și Prognoză (CNSP), iar conturile sunt ținute la
          Trezoreria Statului. Iată cum funcționează mecanismul, ce trebuie
          să faci ca părinte și care sunt capcanele mai puțin cunoscute.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Pentru cine și cât primește statul
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Titular al contului poate fi orice copil care îndeplinește
          cumulativ două condiții: este cetățean român și nu a împlinit 18
          ani. Nu există vârstă minimă — contul se poate deschide chiar din
          primele zile de viață. Fiecare copil are dreptul la un singur cont
          Junior Centenar, deci nu poți deschide mai multe conturi pe numele
          aceluiași minor.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Statul contribuie cu o <strong>primă de 600 lei pe an</strong>,
          până la împlinirea vârstei de 18 ani, condiționat de depunerea
          unei sume minime de <strong>1.200 lei pe an</strong> în cont. Prima
          se constituie la finalul anului calendaristic și se plătește
          cumulat în cont la scadența depozitului, adică la 18 ani.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Important: pentru anul în care titularul împlinește 18 ani, prima
          de stat NU se mai constituie. Practic, prima maximă pe care o
          poate acumula un copil înscris de la vârsta de 1 an e de 17 x 600
          = 10.200 lei, plus dobânda cumulată pe toată perioada.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Dobânda — 3% pe an pe sold, fără impozit
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Dobânda se aplică la soldul contului (depunerile părintelui), nu
          și la primele de stat. Rata e de 3% pe an, cu plată la scadența
          depozitului — la 18 ani. Spre deosebire de depozitele bancare
          obișnuite, primele de stat și dobânzile acumulate NU sunt
          impozabile. Niciun impozit pe venit de 10% nu se aplică la
          încasare.
        </p>
        <p className="text-slate-700 leading-relaxed">
          În plan practic: pentru un copil înscris la 1 an, cu depuneri
          constante de 1.200 lei/an, la 18 ani soldul estimat este de peste
          35.000 lei — cu dobândă cumulată și prime de stat incluse. Calculul
          exact depinde de ritmul depunerilor în interiorul fiecărui an.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Deschiderea contului — automat, fără cerere
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Spre deosebire de orice depozit bancar, Contul Junior Centenar se
          deschide AUTOMAT, pe numele copilului, la unitățile Trezoreriei
          Statului. Nu e necesară cerere din partea părinților, a
          reprezentantului legal sau a unui împuternicit. CNSP e explicită
          pe acest punct — dispoziția legală elimină un pas birocratic.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Coordonatele contului (IBAN-ul atribuit) se publică pe site-ul
          Ministerului Finanțelor Publice. Practic, ca părinte, îl identifici
          folosind CNP-ul copilului. De acolo știi unde să virezi.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Acest mecanism automat există teoretic pentru fiecare cetățean
          minor român. Nu sunt excluși copiii născuți în străinătate dacă
          au dobândit cetățenia română. În practică, verifică la Trezoreria
          Statului din localitate dacă contul a fost generat și pentru copilul
          tău — administrativ, uneori există întârzieri.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Cum depui bani în cont
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Depunerile pot fi făcute de reprezentantul legal sau de alte
          persoane (bunici, rude, chiar terți), oricând, exclusiv în lei.
          Trei modalități prevăzute oficial:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          <li>
            <strong>Prin virament bancar</strong> — direct din contul tău
            curent către IBAN-ul copilului de la Trezorerie. Fără
            comisioane, fără limite per operațiune (altele decât cele
            bancare proprii)
          </li>
          <li>
            <strong>Prin mandat poștal</strong> la oficiile Companiei
            Naționale „Poșta Română" — util pentru persoanele fără cont
            bancar
          </li>
          <li>
            <strong>Numerar la casieriile Trezoreriei Statului</strong> —
            te deplasezi personal la ghișeu
          </li>
        </ul>
        <p className="text-slate-700 leading-relaxed">
          Plafon anual: sumele depuse într-un an nu pot depăși echivalentul
          în lei a 100.000 euro, calculat la cursul de schimb din ultima zi
          a anului precedent. Un plafon generos, relevant mai mult ca
          precauție legală decât ca limitare reală.
        </p>

        <div className="bg-blue-700 text-white rounded-lg p-5 my-4">
          <p className="font-semibold mb-2">
            💡 Sfat practic
          </p>
          <p className="text-sm text-blue-50">
            Fă prima depunere de 1.200 lei imediat ce ai confirmat IBAN-ul,
            indiferent de ce lună e. Depunerea se contabilizează în anul
            calendaristic curent, iar prima de stat de 600 lei se calculează
            pe acel an. Nu amâna până în decembrie — orice întârziere în
            transferul interbancar poate muta depunerea în anul următor,
            caz în care pierzi prima pentru anul curent.
          </p>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Când și cum se retrag banii
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Scadența depozitului este la împlinirea vârstei de 18 ani a
          titularului. La această dată se plătesc: dobânda cumulată pe toată
          perioada + prima de stat cumulată pentru toți anii cu depuneri
          complete. Suma devine disponibilă titularului major, care o poate
          folosi cum dorește — fără restricții legale privind destinația.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Procedura exactă de retragere la 18 ani nu e detaliată pe pagina
          CNSP — se va verifica la unitatea Trezoreriei Statului din raza
          domiciliului la momentul apropierii scadenței. De regulă, titularul
          se prezintă cu actul de identitate și cu dovada CNP-ului, iar
          banii se transferă într-un cont bancar personal.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Situații excepționale de retragere anticipată
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Regula generală e că fondurile nu pot fi atinse până la 18 ani.
          Legea prevede însă excepții limitative, pentru cazuri medicale
          grave:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          <li>
            <strong>Cheltuieli medicale pentru tratarea titularului</strong>
            în boli cu risc de deces: boli infecțioase, boli rare, afecțiuni
            oncologice, malformații congenitale, boli hematologice, diabet,
            accidente domestice, intoxicații
          </li>
          <li>
            <strong>Servicii medico-sociale</strong> pentru titularul cu
            tulburări pervazive de dezvoltare
          </li>
          <li>
            <strong>Recuperare medicală complexă psihoneuromotorie</strong>
          </li>
          <li>
            <strong>Decesul titularului</strong> — sumele revin moștenitorilor
            legali
          </li>
        </ul>
        <p className="text-slate-700 leading-relaxed">
          În aceste cazuri, scadența depozitului e considerată data
          producerii situației excepționale. Dobânda se calculează până la
          acea dată, iar prima de stat se plătește cumulat, inclusiv pentru
          anul în care a intervenit situația.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Important: handicapul generalizat sau alte situații sociale
          (dificultăți financiare familiale, nevoia de a plăti o taxă de
          studii, etc.) NU sunt motive de retragere anticipată. Legea e
          strictă pe acest punct.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Caz special — copiii aflați în protecție specială
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Pentru copiii ocrotiți prin servicii de protecție (centre de
          plasament, asistenți maternali, familii de plasament fără adopție),
          depunerea anuală minimă de 1.200 lei se face din bugetul
          Ministerului Muncii și Justiției Sociale, virarea având loc în
          luna decembrie. Astfel, acești copii beneficiază automat de prima
          de stat anuală.
        </p>
        <p className="text-slate-700 leading-relaxed">
          În cazul adopției, obligația de a face depunerea minimă trece la
          adoptatori, de la data adopției, pentru a menține beneficiul
          primei de stat anuale.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Interdicții — fondul e protejat
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Sumele din cont nu pot face obiectul unei tranzacții, nu pot fi
          cesionate sau gajate, sub sancțiunea nulității actelor respective.
          Practic: nu poți folosi fondurile ca garanție pentru un credit
          personal, nu poți „vinde" cel cont altei persoane, nu-l poți
          transfera la o altă instituție. Fondurile sunt destinate strict
          titularului minor, la împlinirea vârstei majoratului.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Referințe legale
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          <li>
            <strong>OUG nr. 104/2018</strong> privind implementarea
            programului guvernamental „gROwth – Contul individual de
            economii Junior Centenar"
          </li>
          <li>
            <strong>Legea nr. 155/2019</strong> pentru aprobarea OUG nr.
            104/2018
          </li>
          <li>
            <strong>Normele de aplicare</strong> ale OUG nr. 104/2018, din
            16.01.2019
          </li>
          <li>
            <strong>Ordinul nr. 679/1050/314/2024</strong> privind
            modificarea anexei la ordinul comun MFP, Ministerul Muncii și
            Justiției Sociale, și CNSP
          </li>
        </ul>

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

        <hr className="border-slate-200 my-8" />

        <p className="text-sm text-slate-500">
          <strong>Notă importantă:</strong> Articolul sintetizează informațiile
          publicate de Comisia Națională de Strategie și Prognoză (CNSP) la{' '}
          <a
            href="https://cnp.ro/contul_junior_centenar/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:underline"
          >
            cnp.ro/contul_junior_centenar
          </a>
          . Pentru verificarea coordonatelor exacte ale contului copilului,
          a statusului actual al programului (inclusiv eventuale modificări
          legislative ulterioare) și a procedurilor administrative curente,
          consultă site-ul Ministerului Finanțelor Publice, pagina CNSP și
          unitatea locală a Trezoreriei Statului. Articolul nu înlocuiește
          consultanța financiară sau juridică personalizată.
        </p>
      </article>
    </div>
  )
}
