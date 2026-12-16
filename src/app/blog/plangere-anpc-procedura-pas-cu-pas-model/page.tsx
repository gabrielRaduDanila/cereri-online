import type { Metadata } from 'next'
import Link from 'next/link'
import { getArticol } from '@/lib/articole'
import { buildArticleJsonLd } from '@/lib/structured-data'

const meta = getArticol('plangere-anpc-procedura-pas-cu-pas-model')!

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
    intrebare: 'Trebuie să mă adresez întâi comerciantului, sau pot merge direct la ANPC?',
    raspuns:
      'Formal nu există obligație, dar practic ANPC respinge sau amână plângerile unde reclamantul nu a încercat o soluționare directă cu comerciantul. Pașii recomandați: 1) reclamație scrisă la comerciant (poștă cu AR sau predare cu număr de înregistrare), 2) așteptare 30 zile pentru răspuns, 3) dacă e refuzat sau ignorat, plângere la ANPC cu dovada demersului prealabil. Fără acest pas, rata ta de succes scade semnificativ.',
  },
  {
    intrebare: 'La ce ANPC depun — de la mine din oraș sau de unde e firma?',
    raspuns:
      'La Comisariatul Județean pentru Protecția Consumatorilor (CJPC) din județul unde se află sediul comerciantului. Dacă e un magazin fizic, CJPC-ul județului respectivului oraș. Dacă e magazin online, CJPC-ul județului unde firma are sediul social (îl verifici pe anaf.ro după CUI). O plângere depusă la CJPC-ul greșit nu se pierde — se redirecționează intern, dar adaugă 2-3 săptămâni la termen.',
  },
  {
    intrebare: 'În cât timp primesc răspuns de la ANPC?',
    raspuns:
      'Conform OG 27/2002 privind soluționarea petițiilor, termenul este de 30 de zile lucrătoare de la înregistrare. Poate fi prelungit cu maxim 15 zile cu notificare motivată. În practică, pentru cazurile simple (magazin cu infracțiune evidentă) răspunsul vine în 20-30 zile. Pentru cazurile complexe (verificare în teren, expertize) se pot depăși 45 zile. După depășirea termenului, poți escalada la Inspecția ANPC sau direct în contencios administrativ.',
  },
  {
    intrebare:
      'Am un litigiu civil cu un comerciant (interpretare clauze contract, prejudiciu solicitat). ANPC se ocupă?',
    raspuns:
      'Nu. ANPC se ocupă de ÎNCĂLCĂRI ale legislației de protecție a consumatorului, nu de disputele contractuale. Dacă cer bani înapoi pentru servicii prestate defectuos, ANPC poate verifica și sancționa practica, dar nu te poate obliga comerciantul să-ți restituie banii. Pentru restituiri efective ai nevoie de SAL-Fin (soluționare alternativă pentru servicii financiare), mediere sau instanță (cerere de valoare redusă până la 10.000 lei, taxă 50 lei).',
  },
  {
    intrebare:
      'Pot depune plângere anonimă sau trebuie să îmi folosesc identitatea?',
    raspuns:
      'Plângerile anonime sunt luate în considerare DOAR dacă au la bază fapte grave, verificabile obiectiv (ex: publicitate înșelătoare care încalcă legea). Pentru plângerile individuale (produs defect, servicii nerespectate), identitatea e obligatorie — fără CNP, adresă și date de contact, ANPC nu poate deschide dosar. Alternativ: dacă ești angajat al comerciantului și raportezi practici abuzive, legea 571/2004 privind protecția avertizorilor te protejează.',
  },
]

export default function ArticolAnpc() {
  const jsonLd = buildArticleJsonLd(
    meta,
    intrebariFrecvente,
    'Plângere ANPC'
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
        <span className="text-slate-700">Plângere ANPC</span>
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
          ANPC este cel mai eficient instrument pe care îl ai împotriva
          unui comerciant care te-a nedreptățit — dar e eficient doar atunci
          când se află în competența lui. Confuzia între „plângere la
          ANPC" și „cerere de restituire" costă mulți consumatori luni
          pierdute: ANPC poate obliga comerciantul să respecte legea, dar
          nu te poate despăgubi direct. Iată exact ce poate, ce nu poate
          și cum formulezi plângerea ca să fie admisă.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Ce face ANPC și ce nu face
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Autoritatea Națională pentru Protecția Consumatorilor e organ de
          control al pieței — verifică și sancționează încălcări ale
          legislației de protecție a consumatorilor (OG 21/1992, Legea
          363/2007 privind practicile comerciale incorecte, Legea 449/2003
          privind garanțiile, OUG 34/2014 privind cumpărăturile online, și
          altele).
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>Ce POATE ANPC:</strong>
        </p>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          <li>
            Verifică reclamații individuale sau practici generalizate ale
            comercianților
          </li>
          <li>
            Aplică amenzi contravenționale (de la 1.000 la 100.000 lei, în
            funcție de fapta și cifra de afaceri)
          </li>
          <li>
            Dispune măsuri reparatorii (retragerea produselor neconforme,
            modificarea clauzelor abuzive, afișarea corectă a prețurilor)
          </li>
          <li>
            Suspendă sau închide temporar activitatea comerciantului în
            cazuri grave
          </li>
          <li>
            Mediază între consumator și comerciant pentru soluționarea
            amiabilă
          </li>
        </ul>
        <p className="text-slate-700 leading-relaxed">
          <strong>Ce NU POATE ANPC:</strong>
        </p>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          <li>
            Să te despăgubească direct — restituirea banilor rămâne
            responsabilitatea comerciantului
          </li>
          <li>
            Să soluționeze dispute pur contractuale (interpretare clauze,
            prejudicii civile)
          </li>
          <li>
            Să intervină pentru servicii necomerciale (instituții publice,
            notariate, servicii medicale — acestea au autorități proprii)
          </li>
          <li>
            Să dea răspunsuri în timp real sau să intervină urgent peste
            weekend
          </li>
          <li>
            Să înlocuiască instanța de judecată pentru dispute cu miză mare
          </li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Pasul prealabil obligatoriu — reclamația la comerciant
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Formal, legea nu impune o reclamație prealabilă către comerciant,
          dar practica ANPC-ului o cere implicit. Plângerile unde reclamantul
          nu a încercat soluționarea directă sunt frecvent redirecționate
          înapoi cu mențiunea „contactați întâi comerciantul". Pierzi 2-3
          săptămâni și începi de la zero.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Reclamația prealabilă trebuie să fie în SCRIS și depusă într-o
          formă care lasă dovadă: poștă cu confirmare de primire (AR),
          predare la sediu cu număr de înregistrare, e-mail oficial cu
          confirmare de citire. Așteaptă 30 de zile răspunsul. Dacă e
          refuzat sau ignorat, ai dovada demersului prealabil pentru ANPC.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Reclamația prealabilă trebuie să conțină exact aceleași date ca
          plângerea de mai târziu — identificarea tranzacției, descrierea
          faptei, cererea concretă. Dacă e scrisă clar, comercianții serioși
          răspund fără să mai ajungi la ANPC.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Competența teritorială — unde depui plângerea
        </h2>
        <p className="text-slate-700 leading-relaxed">
          ANPC are 42 de Comisariate Județene pentru Protecția Consumatorilor
          (CJPC). Plângerea se depune la CJPC-ul din județul unde se află
          sediul social al comerciantului, nu al tău.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Pentru magazine online, sediul social se verifică pe site-ul ANAF
          după CUI-ul firmei (secțiunea „Verificare contribuabili"). Pentru
          magazine fizice, CJPC-ul este cel al orașului respectiv. O plângere
          depusă la CJPC greșit nu se pierde — se redirecționează intern
          între comisariate, dar adaugă 2-3 săptămâni la termenul total.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Excepție: pentru practici comerciale naționale (publicitate
          înșelătoare pe TV, platforme cu acoperire națională), plângerea se
          poate depune direct la Comisariatul General ANPC, situat în
          București.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Trei moduri de depunere
        </h2>
        <p className="text-slate-700 leading-relaxed">
          <strong>Online prin reclamatii.anpc.ro</strong> — cel mai simplu
          și rapid. Formular dedicat cu câmpuri prestabilite. Atașezi
          documente (bon fiscal, dovada reclamației prealabile, poze,
          corespondență). Primești număr de înregistrare pe mail în câteva
          minute. Timpul tău: 15 minute.
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>Prin poștă cu confirmare de primire</strong> către adresa
          CJPC-ului competent. Avantaj: dovada scrisă a datei de depunere.
          Dezavantaj: durează 3-5 zile în plus pentru primire. Costă 15-20
          lei. Recomandat pentru plângeri cu documente voluminoase.
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>Personal la ghișeul CJPC</strong> — primești număr de
          înregistrare pe loc. Util pentru plângeri urgente sau cazuri unde
          vrei să explici verbal situația. Dezavantaj: timp pierdut cu
          deplasarea.
        </p>

        <div className="bg-blue-700 text-white rounded-lg p-5 my-4">
          <p className="font-semibold mb-2">
            🚀 Generează cererea de reclamație prealabilă
          </p>
          <p className="text-sm text-blue-50 mb-3">
            Pasul obligatoriu înainte de ANPC — reclamația către comerciant.
            Model universal cu temei legal corect, semnătură cu mouse-ul,
            PDF gata de depus sau trimis prin poștă cu AR.
          </p>
          <Link
            href="/cereri/cerere-generala"
            className="inline-block bg-white text-blue-700 font-medium px-4 py-2 rounded-md hover:bg-slate-100 transition"
          >
            Deschide generatorul →
          </Link>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Structura plângerii — 6 elemente obligatorii
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Plângerile fără următoarele elemente sunt respinse pe formă, fără
          analiza fondului:
        </p>
        <ol className="list-decimal pl-6 space-y-2 text-slate-700">
          <li>
            <strong>Datele tale de identificare</strong> — nume complet,
            CNP, CI, adresa, telefon, e-mail. Plângerile anonime nu se
            instrumentează (cu rare excepții pentru încălcări grave
            generalizate).
          </li>
          <li>
            <strong>Identificarea exactă a comerciantului</strong> —
            denumire firmă conform certificatului de la ONRC, CUI, adresa
            sediului social, număr înregistrare ORC, locația magazinului
            dacă e cazul.
          </li>
          <li>
            <strong>Descrierea faptei reclamate</strong> — factuală, fără
            emoții, cu date exacte (data cumpărării, suma plătită, tipul
            produsului/serviciului, descrierea concretă a neconformității).
          </li>
          <li>
            <strong>Temeiul legal</strong> — articolele încălcate: OG
            21/1992 pentru drepturi generale, Legea 449/2003 pentru
            garanții, OUG 34/2014 pentru online, Legea 363/2007 pentru
            practici comerciale incorecte.
          </li>
          <li>
            <strong>Dovada demersului prealabil</strong> — reclamația
            depusă la comerciant, răspunsul primit (sau dovada lipsei
            răspunsului după 30 zile).
          </li>
          <li>
            <strong>Cererea concretă</strong> — ce vrei să facă ANPC:
            verificare, sancționare, obligare la remediu, retragere produs
            de pe piață. Cereri generice („să se ia măsuri") sunt tratate
            vag.
          </li>
        </ol>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Documente anexe
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Enumeri în corpul plângerii și atașezi efectiv:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          <li>Copie bon fiscal sau factură</li>
          <li>Copie carte garanție (dacă e cazul)</li>
          <li>
            Fotografii sau înregistrări video care arată neconformitatea
          </li>
          <li>Copie reclamație prealabilă + dovada depunerii (AR, număr înregistrare)</li>
          <li>
            Copie răspuns comerciant (sau mențiune „fără răspuns după 30
            zile")
          </li>
          <li>
            Corespondență email/SMS cu comerciantul, dacă există
          </li>
          <li>Copie C.I.</li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Ce se întâmplă după depunere
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Primul pas: înregistrarea plângerii, cu număr unic. Primești
          confirmare pe e-mail sau prin poștă, în funcție de canalul de
          depunere. De la această dată curge termenul de 30 zile lucrătoare.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Al doilea pas: comisarii ANPC fac verificări. Pentru cazurile
          simple, verificarea e documentară — se cere punctul de vedere al
          comerciantului în 15 zile. Pentru cazurile cu impact (mai mulți
          reclamanți pentru același produs/magazin), verificare în teren
          cu posibila sancționare contravențională.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Al treilea pas: răspunsul oficial către tine. Posibile rezultate:
          plângere admisă (ANPC confirmă încălcarea și sancționează
          comerciantul), plângere admisă parțial (parte confirmată, parte
          respinsă), plângere respinsă ca neîntemeiată, plângere
          redirecționată (la altă autoritate — CNVM pentru financiar, DSP
          pentru sănătate, etc.).
        </p>
        <p className="text-slate-700 leading-relaxed">
          Important: amenzile aplicate de ANPC merg la bugetul de stat, nu
          la tine. Pentru restituirea banilor rămâne să te înțelegi cu
          comerciantul (acum motivat de sancțiunea primită) sau să mergi la
          instanță.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Când ANPC nu e soluția — alternativele
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Pentru <strong>servicii financiare</strong> (bănci, IFN-uri,
          asigurări), competența o are SAL-Fin (Centrul de Soluționare
          Alternativă a Litigiilor în domeniul Financiar) — procedură
          similară ANPC, dar specializată. Gratuită, decizie în 90 zile.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Pentru <strong>cumpărături transfrontaliere UE</strong> (comerciant
          din alt stat UE), apelează la Centrul European al Consumatorilor
          România (ECC) — mediază în numele tău cu autoritatea similară din
          țara comerciantului. Gratuit.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Pentru <strong>restituirea efectivă a banilor</strong> (nu doar
          sancțiunea), după ANPC ai două opțiuni: mediere (prin mediatori
          autorizați, costuri partajate) sau instanță — cerere de valoare
          redusă până la 10.000 lei, taxă de timbru 50 lei, procedură
          simplificată cu durată medie de 3-6 luni.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Pentru <strong>servicii publice nesatisfăcătoare</strong>
          (instituții, primării, ANAF), ANPC nu are competență — plângerea
          se face la instituția respectivă, iar în lipsa răspunsului la
          prefectură, Agenția Națională a Funcționarilor Publici sau
          Avocatul Poporului.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Greșeli frecvente care îți slăbesc plângerea
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Primul vinovat: lipsa demersului prealabil. ANPC o cere implicit
          și plângerile fără dovadă de reclamație la comerciant sunt
          redirecționate automat — pierzi timp.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Al doilea: ton emoțional sau acuzator. „Comerciantul m-a tratat
          cu desconsiderare" nu e o faptă contravențională. „Comerciantul a
          refuzat să-mi elibereze bonul fiscal pentru produsul X" este. Te
          rezumi la fapte verificabile.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Al treilea: cereri vagi. „Să se ia măsuri" nu obligă ANPC la
          nimic concret. „Solicit verificarea respectării OUG 34/2014 și
          dispunerea restituirii dreptului meu de retragere în 14 zile"
          direcționează clar răspunsul.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Al patrulea: lipsa dovezilor. Fotografii datate, copii ale
          comunicărilor, bonuri, facturi — toate cresc dramatic șansele de
          admitere. Plângerile fără dovezi sunt respinse pe lipsă probatorie.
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
          Generează cererea de reclamație prealabilă →
        </Link>


        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Surse oficiale
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          <li>
            <strong>OG 21/1992 privind protecția consumatorilor</strong> — cadrul general:{' '}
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
            <strong>Legea 363/2007 privind practicile comerciale incorecte</strong> — temei pentru plângeri:{' '}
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
            <strong>OUG 34/2014 privind cumpărăturile online</strong> — dreptul de retragere în 14 zile:{' '}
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
            <strong>ANPC — reclamații online</strong> — depunere plângere directă:{' '}
            <a
              href="https://reclamatii.anpc.ro/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 hover:underline"
            >
              reclamatii.anpc.ro
            </a>
          </li>
        </ul>

        <hr className="border-slate-200 my-8" />

        <p className="text-sm text-slate-500">
          <strong>Notă:</strong> Articolul reflectă cadrul legal românesc
          privind protecția consumatorului la data publicării (OG 21/1992
          cu modificările ulterioare, Legea 449/2003, OUG 34/2014, Legea
          363/2007, OG 27/2002 privind petițiile). Pentru dispute cu miză
          mare, litigii transfrontaliere complexe sau situații atipice,
          consultarea unui avocat specializat în dreptul consumatorului
          rămâne recomandată. Articolul nu înlocuiește consultanța
          personalizată.
        </p>

        <p className="text-sm text-slate-500 mt-4">
          <strong>Vezi și:</strong>{' '}
          <Link
            href="/blog/cerere-restituire-bani-produs-defect-garantie"
            className="text-blue-700 hover:underline"
          >
            Cerere restituire bani pentru produs defect — drepturile tale
            conform legii
          </Link>
          .
        </p>
      </article>
    </div>
  )
}
