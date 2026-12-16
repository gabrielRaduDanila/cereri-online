import type { Metadata } from 'next'
import Link from 'next/link'
import { getArticol } from '@/lib/articole'
import { buildArticleJsonLd } from '@/lib/structured-data'

const meta = getArticol('cerere-indemnizatie-somaj-cuantum-stagiu-termen')!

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
    intrebare: 'Am demisionat din proprie inițiativă. Mai pot primi șomaj?',
    raspuns:
      'În regulă generală, nu. Legea 76/2002 condiționează indemnizația de pierderea involuntară a locului de muncă — concediere, expirare contract determinat, desființare post, reorganizare. Demisia la inițiativa angajatului exclude dreptul la indemnizație. Excepție: demisia pentru motive imputabile angajatorului (neplata salariului, hărțuire dovedită, condiții improprii confirmate de ITM) — dar trebuie dovedit documentat și e o procedură lungă. În practică, demisia obișnuită = fără șomaj.',
  },
  {
    intrebare: 'Cât primesc ca indemnizație și pe ce perioadă?',
    raspuns:
      'Cuantumul de bază: 75% din salariul minim brut garantat (circa 2.550 lei brut la nivelul 2026, verifică actualizarea în an). Dacă ai stagiu de cotizare mai lung, se adaugă o sumă variabilă: 3% din media veniturilor pentru stagii între 3-5 ani, 5% pentru 5-10 ani, 7% pentru 10-20 ani, 10% pentru peste 20 ani. Durata: 6 luni (stagiu 1-5 ani), 9 luni (5-10 ani), 12 luni (peste 10 ani). Pentru persoanele peste 55 ani cu stagii mari, durata poate fi extinsă.',
  },
  {
    intrebare: 'Ce se întâmplă dacă pierd termenul de 30 de zile?',
    raspuns:
      'Pierzi definitiv dreptul la indemnizație pentru perioada scursă. Dacă depui după 30 zile dar înainte de 12 luni de la încetarea contractului, indemnizația se acordă DOAR de la data depunerii cererii (nu retroactiv). După 12 luni, dreptul se stinge complet. Termenul de 30 de zile se calculează de la data încetării contractului, nu de la data primirii documentelor finale de la fostul angajator.',
  },
  {
    intrebare:
      'Pot refuza orice loc de muncă propus de AJOFM cât timp primesc șomaj?',
    raspuns:
      'Nu. Beneficiarul are obligația legală să accepte locurile de muncă corespunzătoare pregătirii și experienței, situate în raza de 50 km de domiciliu. Refuzul nejustificat a două oferte de muncă potrivite atrage sistarea indemnizației. Refuzurile justificate (loc impropriu pregătirii, salariu sub 50% din cel anterior, probleme medicale documentate) trebuie motivate în scris și evaluate de AJOFM.',
  },
  {
    intrebare:
      'Pot lucra cu contract part-time sau PFA în timp ce primesc șomaj?',
    raspuns:
      'Nu — angajarea cu contract (indiferent de normă) atrage încetarea indemnizației. Activitățile independente (PFA, SRL, drepturi de autor) cu venituri peste pragul minim lunar (jumătate din salariul minim brut) atrag la fel încetarea. Activitățile ocazionale sub acest prag (gen zilier, drepturi de autor sporadic) pot fi declarate fără pierderea dreptului. Nedeclararea reprezintă fraudă — atrage recuperarea sumelor plus amenzi.',
  },
]

export default function ArticolSomaj() {
  const jsonLd = buildArticleJsonLd(
    meta,
    intrebariFrecvente,
    'Indemnizație șomaj'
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
        <span className="text-slate-700">Indemnizație șomaj</span>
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
          Pierderea locului de muncă e un moment în care timpul contează mai
          mult decât pare. Legea îți oferă 30 de zile de la încetarea
          contractului să depui dosarul de șomaj — un termen care curge
          calendaristic, fără pauze pentru sărbători sau pentru ezitări.
          Fiecare zi pierdută peste acest termen înseamnă luni în care nu vei
          mai primi indemnizația înapoi. Iată exact cine are dreptul, cum se
          calculează cuantumul și ce faci în primele 30 de zile.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Cine are dreptul — condițiile cumulative
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Legea 76/2002 privind sistemul asigurărilor pentru șomaj (în forma
          actualizată cu modificările din Legea 283/2022 și OUG 71/2024)
          stabilește patru condiții care trebuie îndeplinite cumulativ.
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>Prima: încetarea involuntară a raportului de muncă.</strong>
          Concediere pentru motive neimputabile salariatului, expirarea
          contractului pe durată determinată, desființarea postului,
          reorganizare, dizolvarea angajatorului. Excluse: demisia la
          inițiativa angajatului, concedierea disciplinară, încetarea prin
          acordul părților (acest ultim caz are nuanțe — vezi mai jos).
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>A doua: stagiul minim de cotizare.</strong> 12 luni de
          contribuții la sistemul asigurărilor sociale în ultimele 24 de
          luni anterioare înregistrării la AJOFM. Perioadele de concediu
          medical, concediu maternal, serviciu militar se asimilează ca
          perioade de cotizare.
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>A treia: lipsa veniturilor din activități profesionale.</strong>
          La data cererii nu trebuie să ai contract de muncă activ, calitatea
          de funcționar public, nu trebuie să derulezi activități independente
          care generează venituri peste pragul minim lunar.
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>A patra: aptitudine pentru muncă.</strong> Să nu fi pensionar
          (inclusiv pensie de invaliditate gradul 1 sau 2), să fi apt pentru
          muncă (certificat medical). Studenții învățământului superior de zi
          nu beneficiază de indemnizație pentru perioada studiilor.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Termenul critic — 30 de zile
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Cererea pentru indemnizația de șomaj se depune în maxim 30 de zile
          calendaristice de la data încetării raportului de muncă (art. 41
          Legea 76/2002). Termenul curge de la data trecută în decizia de
          încetare sau în ultima zi lucrată — nu de la primirea cărții de
          muncă electronice sau a adeverinței de venit.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Două scenarii practice. Dacă depui în 30 de zile, indemnizația
          curge de la data încetării contractului. Dacă depui după 30 de zile
          dar înainte de 12 luni, indemnizația curge DOAR de la data
          cererii — pierzi definitiv perioada scursă. După 12 luni, dreptul
          la indemnizație se stinge și nu mai poate fi redeschis pentru
          încetarea respectivă.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Excepție importantă: dacă în primele 30 zile ai fost spitalizat,
          privat de libertate sau în străinătate, poți cere repunerea în
          termen cu documente doveditoare (externare, document consular).
          Decizia aparține AJOFM-ului.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Cuantumul — formula completă
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Indemnizația are două componente care se adună: baza + cuantumul
          suplimentar din vechime.
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>Baza fixă:</strong> 75% din salariul minim brut garantat la
          nivel național. În 2026, salariul minim e 3.400 lei brut — baza
          indemnizației ajunge la ~2.550 lei. Se actualizează automat când
          crește salariul minim.
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>Suplimentul pentru stagiu</strong> (calculat ca procent din
          media salariilor din ultimele 12 luni de activitate):
        </p>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          <li>
            <strong>1-3 ani stagiu:</strong> doar baza, fără supliment
          </li>
          <li>
            <strong>3-5 ani stagiu:</strong> +3% din media veniturilor
          </li>
          <li>
            <strong>5-10 ani stagiu:</strong> +5% din media veniturilor
          </li>
          <li>
            <strong>10-20 ani stagiu:</strong> +7% din media veniturilor
          </li>
          <li>
            <strong>peste 20 ani stagiu:</strong> +10% din media veniturilor
          </li>
        </ul>
        <p className="text-slate-700 leading-relaxed">
          Exemplu concret: cineva cu stagiu de 15 ani și media salariilor
          de 6.000 lei brut va primi ~2.550 (baza) + ~420 (7% din 6000) =
          ~2.970 lei brut lunar, pe o durată de 12 luni.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Durata plății — direct corelată cu vechimea
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          <li>
            <strong>Stagiu 1-5 ani:</strong> 6 luni
          </li>
          <li>
            <strong>Stagiu 5-10 ani:</strong> 9 luni
          </li>
          <li>
            <strong>Stagiu peste 10 ani:</strong> 12 luni
          </li>
        </ul>
        <p className="text-slate-700 leading-relaxed">
          Pentru persoanele peste 55 de ani cu stagiu de cotizare de cel
          puțin 10 ani (sau peste 60 ani femei / 65 ani bărbați cu stagiu
          complet), durata se poate extinde cu 3-6 luni, în funcție de caz.
        </p>

        <div className="bg-blue-700 text-white rounded-lg p-5 my-4">
          <p className="font-semibold mb-2">
            🚀 Generează cererea pentru AJOFM
          </p>
          <p className="text-sm text-blue-50 mb-3">
            Model universal cu toate datele cerute. Completezi, semnezi cu
            mouse-ul, descarci PDF-ul și o depui împreună cu actele la
            AJOFM-ul din raza domiciliului.
          </p>
          <Link
            href="/cereri/cerere-generala"
            className="inline-block bg-white text-blue-700 font-medium px-4 py-2 rounded-md hover:bg-slate-100 transition"
          >
            Deschide generatorul →
          </Link>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Dosarul complet — ce documente duci
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Documentele obligatorii pentru dosarul de șomaj:
        </p>
        <ol className="list-decimal pl-6 space-y-2 text-slate-700">
          <li>
            <strong>Cererea</strong> — formular tip AJOFM sau model propriu
            cu toate datele cerute (nume complet, CNP, CI, adresa, datele
            fostului angajator, data încetării, stagiul de cotizare)
          </li>
          <li>
            <strong>Act de identitate</strong> în original și copie
          </li>
          <li>
            <strong>Carnet de muncă</strong> (pentru perioadele anterioare
            2011) sau <strong>adeverință de la Casa de Pensii</strong>
            privind stagiul total de cotizare (REVISAL)
          </li>
          <li>
            <strong>Decizia de încetare a contractului de muncă</strong>,
            emisă de fostul angajator, în original
          </li>
          <li>
            <strong>Adeverința de venit</strong> cu media salariilor din
            ultimele 12 luni, de la fostul angajator
          </li>
          <li>
            <strong>Diplomă de studii</strong> și, dacă ai, certificate de
            calificare profesională (pentru înregistrarea în baza de date de
            locuri de muncă)
          </li>
          <li>
            <strong>Act de deschidere cont bancar</strong> (extras sau
            card copie) — indemnizația se plătește exclusiv prin virament
          </li>
          <li>
            <strong>Fișa medicală</strong> de la medicul de familie (apt
            pentru muncă)
          </li>
        </ol>
        <p className="text-slate-700 leading-relaxed">
          Dosarul se depune la AJOFM-ul din raza domiciliului (nu al ultimului
          angajator). Lista agențiilor pe anofm.ro. Majoritatea AJOFM-urilor
          oferă programare online — recomandat, pentru a evita așteptarea.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Obligațiile beneficiarului
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Plata indemnizației nu e „venit pasiv" — beneficiarul are obligații
          active, al căror neîndeplinire atrage sistarea sau încetarea
          dreptului.
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>Prezență lunară la AJOFM</strong> la data stabilită în
          contractul de asigurare, pentru vizarea carnetului. Absența
          nejustificată atrage suspendarea plății. Dacă nu te poți prezenta
          (medical, deplasare), anunți în prealabil.
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>Căutarea activă a unui loc de muncă</strong> — participare
          la bursa locurilor de muncă, răspuns la ofertele propuse de
          agenție, participare la cursuri de calificare recomandate.
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>Comunicarea schimbărilor</strong> — angajare, orice venit
          obținut, schimbare domiciliu, alte modificări. Neanunțarea în 3
          zile de la producere atrage recuperarea sumelor plus sancțiuni.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Când se suspendă sau încetează plata
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Suspendarea (temporară): absență nejustificată de la vizarea
          lunară, îmbolnăvire peste 30 zile fără comunicare, incapacitate
          temporară de muncă declarată.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Încetarea (definitivă): angajare cu contract individual de muncă,
          înregistrare ca PFA sau asociat unic SRL cu venituri peste pragul
          minim, refuzul a două oferte potrivite de muncă, pensionare,
          decesul beneficiarului, împlinirea termenului maxim de 6/9/12
          luni, plecarea definitivă din țară.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Nuanță — încetarea prin acordul părților
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Punct des neînțeles. Încetarea contractului de muncă „prin acordul
          părților" (art. 55 lit. b Codul Muncii) nu e automat exclusă de la
          indemnizație, dar interpretarea AJOFM variază. Unele agenții o
          tratează ca o formă de demisie (exclusă), altele ca o încetare
          involuntară (admisă) dacă acordul a fost inițiat de angajator sau
          în contextul unei restructurări.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Recomandare practică: când încetarea e prin acord, cere angajatorului
          să menționeze explicit în decizie motivul (ex: „la propunerea
          angajatorului, în vederea restructurării"). Documentul schimbă
          interpretarea AJOFM-ului. Lipsa oricărei motivări tinde să fie
          interpretată defavorabil.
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

        <Link
          href="/cereri/cerere-generala"
          className="inline-block bg-blue-700 hover:bg-blue-800 text-white font-medium px-6 py-3 rounded-md transition mt-6"
        >
          Generează cererea pentru AJOFM →
        </Link>


        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Surse oficiale
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          <li>
            <strong>Legea 76/2002 privind sistemul asigurărilor pentru șomaj</strong> — cu modificările ulterioare (Legea 283/2022, OUG 71/2024):{' '}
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
            <strong>Agenția Națională pentru Ocuparea Forței de Muncă (ANOFM)</strong> — depunere dosar, verificare drepturi, locuri de muncă:{' '}
            <a
              href="https://www.anofm.ro/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 hover:underline"
            >
              anofm.ro
            </a>
          </li>
        </ul>

        <hr className="border-slate-200 my-8" />

        <p className="text-sm text-slate-500">
          <strong>Notă:</strong> Articolul reflectă cadrul Legii 76/2002
          privind sistemul asigurărilor pentru șomaj, cu modificările
          ulterioare, la data publicării. Cuantumurile se actualizează
          periodic prin hotărâri de guvern. Pentru situații atipice (încetare
          contestată în instanță, concediere disciplinară eronată, stagii
          complexe cu perioade în străinătate), recomandăm verificare directă
          la AJOFM sau consultare cu un consilier juridic. Articolul nu
          înlocuiește consultanța personalizată.
        </p>
      </article>
    </div>
  )
}
