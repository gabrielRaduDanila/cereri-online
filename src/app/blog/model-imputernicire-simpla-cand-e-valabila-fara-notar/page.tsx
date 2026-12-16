import type { Metadata } from 'next'
import Link from 'next/link'
import { getArticol } from '@/lib/articole'
import { buildArticleJsonLd } from '@/lib/structured-data'

const meta = getArticol(
  'model-imputernicire-simpla-cand-e-valabila-fara-notar'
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
    intrebare: 'Pot da o împuternicire pentru a-mi ridica mașina de la service?',
    raspuns:
      'Da, cu împuternicire simplă (sub semnătură privată), dacă service-ul acceptă. Majoritatea o acceptă fără probleme — specifici datele mandatarului (nume, CNP, CI), datele mașinii (număr înmatriculare, VIN, marcă) și scopul limitat („ridicarea autoturismului după reparația din data de X"). Adaugă copia CI-ului tău. Pentru vânzare-cumpărare mașină, în schimb, este obligatorie procura autentificată notarial.',
  },
  {
    intrebare: 'Împuternicirea pentru ANAF sau primărie trebuie notarială?',
    raspuns:
      'Pentru operațiuni uzuale (depunere declarații, ridicare documente, consultare dosar), împuternicirea sub semnătură privată e acceptată. Pentru operațiuni cu impact patrimonial semnificativ (contestații, acorduri de plată eșalonată, radieri bunuri impozabile), unele direcții cer autentificare notarială. Verifică pe site-ul instituției sau sună — regulile diferă între ANAF-uri județene și primării.',
  },
  {
    intrebare: 'Cât timp e valabilă o împuternicire?',
    raspuns:
      'Durata e cea pe care o stabilești tu în document. Dacă nu specifici termen, se consideră valabilă atât timp cât scopul nu e îndeplinit sau atât timp cât nu o revoci expres. Revocarea se face în scris și se comunică mandatarului și instituției unde a fost folosită. Pentru protecția ta, specifică întotdeauna o dată-limită concretă (ex: „valabilă până la 31.12.2026" sau „valabilă pentru o singură operațiune").',
  },
  {
    intrebare:
      'Mandatarul poate sub-împuternici pe altcineva să facă ce i-am cerut eu?',
    raspuns:
      'Nu, decât dacă specifici expres în împuternicire „cu drept de substituire" (art. 2023 Cod Civil). În lipsa acestei mențiuni, dacă mandatarul nu poate executa personal, trebuie să renunțe la împuternicire — nu are dreptul să o transfere. Altfel, instituția poate refuza operațiunea, iar tu nu ești obligat la actele făcute de terțul neautorizat.',
  },
  {
    intrebare: 'E valabilă împuternicirea trimisă prin e-mail sau WhatsApp?',
    raspuns:
      'În formă pur electronică (fără semnătură olografă scanată), nu. Instituțiile cer original cu semnătură olografă sau, în cel mai bun caz, PDF scanat cu semnătura trasată de mână. Fotografia telefonului cu împuternicirea semnată, trimisă pe WhatsApp, e o soluție de depanare rapidă pentru cazuri mici (ridicare pachet poștă la rude), dar nu are aceeași putere juridică. Pentru sume mari sau operațiuni oficiale, originalul se predă fizic.',
  },
]

export default function ArticolImputernicire() {
  const jsonLd = buildArticleJsonLd(
    meta,
    intrebariFrecvente,
    'Împuternicire simplă'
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
        <span className="text-slate-700">Model împuternicire simplă</span>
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
          Confuzia între „împuternicire simplă" și „procură notarială" costă
          mulți români drumuri inutile la notar sau refuzuri la ghișeu.
          Legea distinge clar între cele două instrumente, iar Codul Civil
          (art. 2009-2042) stabilește exact când e nevoie de autentificare și
          când nu. Mai jos — harta completă a cazurilor uzuale și structura
          unei împuterniciri care funcționează.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Împuternicire simplă vs. procură autentificată
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Ambele sunt forme de mandat — contract prin care o persoană
          (mandant) împuternicește o altă persoană (mandatar) să încheie acte
          juridice în numele și pe seama sa. Diferența e de formă, nu de
          esență:
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>Împuternicirea simplă</strong> (sub semnătură privată) —
          scrisă de mandant, cu semnătură olografă, fără intervenția
          notarului. Rapidă (10 minute), gratuită, acceptată pentru majoritatea
          operațiunilor uzuale. Puterea probatorie e redusă în caz de
          contestare (nu are dată certă, autenticitatea semnăturii poate fi
          contestată).
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>Procura autentificată notarial</strong> — întocmită la
          notariat, semnată în fața notarului, înregistrată în registrul
          notarial. Costă 50-200 lei în funcție de volum. Are dată certă,
          autenticitatea semnăturii e necontestabilă, se verifică în registrul
          național al notarilor publici (RNCNN).
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Când e obligatorie procura autentificată
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Regula simplă (art. 2013 Cod Civil): procura trebuie încheiată în
          aceeași formă prevăzută de lege pentru actul pe care mandatarul
          urmează să-l încheie. Dacă vânzarea unei case se face prin act
          autentic, procura pentru vânzarea casei trebuie să fie tot
          autentificată.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Cazurile practice în care autentificarea notarială e OBLIGATORIE:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          <li>
            <strong>Vânzare-cumpărare imobile</strong> (case, apartamente,
            terenuri) — procură autentică obligatorie
          </li>
          <li>
            <strong>Vânzare-cumpărare autoturisme</strong> cu valoare
            semnificativă — majoritatea notariatelor și RAR-urilor cer
            procură autentică
          </li>
          <li>
            <strong>Operațiuni bancare cu impact patrimonial</strong> —
            deschidere/închidere cont cu sume mari, contractare credit, acces
            la casetă de valori
          </li>
          <li>
            <strong>Reprezentare în instanță</strong> — procura e autentică
            sau dată în fața judecătorului
          </li>
          <li>
            <strong>Succesiuni și moșteniri</strong> — orice reprezentare la
            notariat în dosare succesorale
          </li>
          <li>
            <strong>Donații</strong> — forma autentică e condiție de valabilitate
          </li>
          <li>
            <strong>Reprezentare la Registrul Comerțului</strong> pentru
            modificări cu impact asupra capitalului social
          </li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Când e suficientă împuternicirea simplă
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Majoritatea situațiilor cotidiene se încadrează aici. Împuternicirea
          sub semnătură privată funcționează pentru:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          <li>
            <strong>Ridicare documente de la instituții publice</strong>
            (adeverințe primărie, acte de stare civilă, decizii ANAF uzuale)
          </li>
          <li>
            <strong>Ridicare colete/corespondență de la poștă sau curier</strong>
            — Poșta Română acceptă explicit împuternicire simplă cu copia CI
          </li>
          <li>
            <strong>Reprezentare la examene și concursuri administrative</strong>
            (ridicare rezultate, depunere contestații simple)
          </li>
          <li>
            <strong>Operațiuni uzuale la ANAF</strong> — depunere declarații,
            consultare dosar, ridicare adeverințe fiscale
          </li>
          <li>
            <strong>Reparații auto și ridicare mașini de la service</strong>
            (dacă service-ul acceptă)
          </li>
          <li>
            <strong>Reprezentare la școală/universitate</strong> pentru elevi
            majori sau studenți (ridicare diplome, foi matricole, situații
            școlare)
          </li>
          <li>
            <strong>Operațiuni la angajator</strong> — ridicare adeverințe
            salariale, cartea de muncă, copii documente
          </li>
          <li>
            <strong>Reprezentare la asigurători</strong> pentru constatări
            amiabile de daune mici
          </li>
        </ul>

        <div className="bg-blue-700 text-white rounded-lg p-5 my-4">
          <p className="font-semibold mb-2">
            🚀 Generează împuternicirea simplă
          </p>
          <p className="text-sm text-blue-50 mb-3">
            Model universal cu toate elementele obligatorii: date complete
            mandant și mandatar, scopul limitat, durata, semnătura olografă.
            PDF gata de imprimat.
          </p>
          <Link
            href="/cereri/cerere-generala"
            className="inline-block bg-white text-blue-700 font-medium px-4 py-2 rounded-md hover:bg-slate-100 transition"
          >
            Deschide generatorul →
          </Link>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Structura obligatorie — 6 elemente
        </h2>
        <p className="text-slate-700 leading-relaxed">
          O împuternicire pe care instituțiile o acceptă fără ezitare conține
          strict șase elemente:
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>1. Titlul explicit.</strong> „Împuternicire" sau „Procură
          sub semnătură privată". Centrat, cu majuscule. Fără titlu,
          documentul se interpretează ambiguu.
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>2. Datele mandantului.</strong> Tu, cel care împuternicește:
          nume complet conform CI, CNP, seria și numărul CI, adresa de
          domiciliu completă.
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>3. Datele mandatarului.</strong> Persoana împuternicită:
          aceleași date (nume, CNP, CI, adresă). Împuternicirea e nominală —
          o altă persoană, chiar dacă rudă, nu poate folosi documentul.
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>4. Obiectul împuternicirii — scopul LIMITAT.</strong> Cheia
          unei împuterniciri eficiente. Enumerezi exact ce poate face
          mandatarul: „să ridice pachetul cu numărul X de la oficiul poștal
          Y", „să depună declarația de impunere pentru autoturismul cu
          numărul Z", „să mă reprezinte la ședința din data T". Împuterniciri
          generale („să facă tot ce e necesar") sunt tratate cu suspiciune.
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>5. Durata de valabilitate.</strong> Opțiuni uzuale: până la
          o dată specifică („valabilă până la 31.03.2027"), pentru o singură
          operațiune („valabilă pentru o singură utilizare"), sau pentru
          perioada necesară realizării scopului. Lipsa duratei lasă
          împuternicirea „deschisă", ceea ce poate crea probleme ulterioare.
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>6. Data, locul, semnătura olografă a mandantului.</strong>
          Semnătura identică cu cea de pe CI. Pentru operațiuni cu miză mai
          mare, atașează copie a CI mandantului — mulți ghișeari o cer
          oricum.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Elemente opționale dar recomandate
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Două mențiuni pe care le poți adăuga în funcție de nevoie:
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>Dreptul de substituire (art. 2023 Cod Civil)</strong> — dacă
          vrei ca mandatarul să poată trimite pe altcineva în locul lui, se
          menționează expres („cu drept de substituire către o persoană la
          alegerea sa"). Fără această clauză, substituirea nu e permisă.
        </p>
        <p className="text-slate-700 leading-relaxed">
          <strong>Instrucțiuni specifice sau limite.</strong> „Este autorizat
          să depună cererea, dar NU să retragă documente originale",
          „Operațiunile de peste 1000 lei necesită acord suplimentar pe
          e-mail". Limitele sunt opozabile instituțiilor dacă le-au fost
          comunicate.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Revocarea împuternicirii
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Împuternicirea e revocabilă oricând de către mandant, fără
          justificare (art. 2030 Cod Civil). Revocarea trebuie făcută în
          scris și comunicată atât mandatarului, cât și instituției unde a
          fost utilizată împuternicirea.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Comunicarea e esențială — fără ea, actele făcute de mandatar
          înainte să afle de revocare rămân valabile și te obligă. Cea mai
          sigură metodă: poștă cu confirmare de primire (AR), atât către
          mandatar, cât și către instituție.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Revocarea nu afectează actele deja încheiate — doar blochează
          operațiuni viitoare. Pentru procurile autentificate, revocarea se
          face tot la notariat și se înscrie în registrul notarial.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Greșeli frecvente care invalidează împuternicirea
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Primul vinovat al refuzurilor la ghișeu: scopul vag sau prea larg.
          „Să mă reprezinte la ANAF" permite orice — dar tocmai de aceea
          ghișeul va cere procură autentificată pentru operațiuni cu impact
          patrimonial. Specifică exact.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Al doilea: lipsa copiei CI-ului mandantului. Mulți ghișeari refuză
          împuternicirile fără copie CI atașată, chiar dacă formal nu ar
          putea. Pune întotdeauna copie — scutește ore pierdute.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Al treilea: semnătura „aproximativă", diferită de cea de pe CI.
          Pentru operațiuni cu miză, autenticitatea semnăturii poate fi
          contestată. Folosește consecvent aceeași semnătură.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Al patrulea: împuterniciri cu scop „toate și orice". Instituțiile
          serioase le tratează cu suspiciune și adesea cer procură autentificată
          sau refuză operațiunea. Împuternicirile punctuale, cu scop clar
          delimitat, trec fără probleme.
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
          Generează împuternicirea →
        </Link>


        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Surse oficiale
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          <li>
            <strong>Codul Civil (Legea 287/2009)</strong> — art. 2009-2042 privind mandatul:{' '}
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
            <strong>Uniunea Națională a Notarilor Publici</strong> — informații despre procurile autentificate:{' '}
            <a
              href="https://www.uniuneanotarilor.ro/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 hover:underline"
            >
              uniuneanotarilor.ro
            </a>
          </li>
        </ul>

        <hr className="border-slate-200 my-8" />

        <p className="text-sm text-slate-500">
          <strong>Notă:</strong> Articolul se referă la împuternicirea
          civilă uzuală, în sensul art. 2009-2042 din Codul Civil. Pentru
          situații cu miză mare (tranzacții imobiliare, operațiuni bancare
          de valoare, reprezentare în instanță, moșteniri), procura
          autentificată notarial rămâne regula. Articolul nu înlocuiește
          consultanța unui notar sau avocat.
        </p>
      </article>
    </div>
  )
}
