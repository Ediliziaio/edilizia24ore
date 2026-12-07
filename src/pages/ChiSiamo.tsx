import { Link } from 'react-router';
import SeoHead from '@/components/SeoHead';
import Breadcrumbs from '@/components/Breadcrumbs';
import { SITE_URL } from '@/data/types';
import { breadcrumbLd } from '@/lib/seo';

// No named personas: articles carry a collective byline, so this page
// describes the process instead of listing people a reader could not verify.
const DESKS = [
  {
    area: 'Detrazioni',
    detail:
      'Bonus ristrutturazioni, ecobonus, sismabonus e bonus mobili: aliquote, massimali, requisiti e adempimenti verso Agenzia delle Entrate ed ENEA, sempre riferiti al provvedimento che li istituisce.',
  },
  {
    area: 'Conto Termico',
    detail:
      'Incentivi GSE per impianti ed efficienza energetica: chi può chiederli, quali interventi rientrano, come si presenta la domanda e in quanto tempo arriva il contributo.',
  },
  {
    area: 'IVA in edilizia',
    detail:
      'Aliquote agevolate al 4% e al 10%, beni significativi, reverse charge e fatturazione dei lavori, con le regole che valgono per imprese e committenti.',
  },
  {
    area: 'Crediti d’imposta',
    detail:
      'Cessione del credito e sconto in fattura dove ancora ammessi, compensazione, controlli e responsabilità di chi cede e di chi acquista.',
  },
];

export default function ChiSiamo() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Chi siamo', path: '/chi-siamo' },
  ];

  return (
    <>
      <SeoHead
        title="Chi siamo — la redazione di Edilizia 24 Ore"
        description="Chi pubblica Edilizia 24 Ore, come nascono gli articoli e perché la firma è collettiva: fonti utilizzate, linea editoriale, correzioni e responsabilità legale dell’editore."
        canonical={`${SITE_URL}/chi-siamo`}
        jsonLd={[breadcrumbLd(crumbs)]}
      />

      <div className="mx-auto max-w-3xl px-4 py-10">
        <Breadcrumbs crumbs={crumbs} />

        <article>
          <h1 className="font-serif text-3xl font-bold text-ink sm:text-4xl">
            Chi siamo: la redazione di Edilizia 24 Ore
          </h1>

          <div className="article-body mt-6">
            <p>
              Edilizia 24 Ore è una testata online indipendente che si occupa di bonus e fisco
              edilizio: detrazioni per la casa e il condominio, Conto Termico, IVA agevolata nei
              lavori edili, crediti d'imposta, cessione e sconto in fattura. Scriviamo per i
              privati che ristrutturano, per le imprese e per i tecnici che seguono le pratiche,
              con requisiti, massimali, scadenze e adempimenti. Anche le guide di confronto sui
              prodotti nascono da lì: servono a capire quali interventi danno diritto
              all'agevolazione.
            </p>
            <p>
              Ogni articolo parte da fonti verificabili e citate: gazzette ufficiali, provvedimenti
              dell'Agenzia delle Entrate, dati Istat e ANCE, schede tecniche dei produttori. Le
              classifiche Top 10 e Top 5 seguono criteri dichiarati e aggiornati ogni anno, perché
              la fiducia dei lettori si costruisce con la trasparenza del metodo, non con le
              credenziali di chi firma.
            </p>
            <p>
              Crediamo in un'informazione tecnica che non rinunci alla chiarezza: ogni pezzo apre
              con la risposta che il lettore sta cercando, approfondisce con dati e contesto, e si
              chiude con le domande più frequenti. Niente riempitivi, niente copia-incolla dai
              comunicati stampa.
            </p>
          </div>

          <section aria-labelledby="team-heading" className="mt-12">
            <h2 id="team-heading" className="mb-4 font-serif text-2xl font-bold text-ink">
              Chi firma gli articoli
            </h2>
            <div className="article-body">
              <p>
                Gli articoli di Edilizia 24 Ore sono firmati <strong>«Redazione Edilizia 24 Ore»</strong>:
                sono il risultato di un lavoro collettivo di stesura, verifica e aggiornamento, non
                dell’opera di un singolo autore. Preferiamo una firma collettiva verificabile a nomi
                che il lettore non potrebbe controllare.
              </p>
              <p>
                La responsabilità editoriale e legale dei contenuti è di Domus Group S.r.l., i cui
                dati completi sono in fondo a ogni pagina e nella{' '}
                <Link to="/contatti" className="font-medium text-brand underline">
                  pagina contatti
                </Link>
                .
              </p>
            </div>

            <h3 className="mb-4 mt-8 font-serif text-xl font-bold text-ink">Le aree che seguiamo</h3>
            <div className="grid gap-5 sm:grid-cols-2">
              {DESKS.map((d) => (
                <div key={d.area} className="rounded-md border border-neutral-200 p-5">
                  <h4 className="font-serif text-lg font-bold text-ink">{d.area}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{d.detail}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-neutral-600">
              Per le classifiche comparative i criteri, le fonti e i limiti del metodo sono
              dichiarati nella{' '}
              <Link to="/metodologia" className="font-medium text-brand underline">
                pagina metodologia
              </Link>
              .
            </p>
          </section>

          <section aria-labelledby="linea-heading" className="mt-12">
            <h2 id="linea-heading" className="mb-4 font-serif text-2xl font-bold text-ink">
              Linea editoriale e correzioni
            </h2>
            <div className="article-body">
              <p>
                Le norme edilizie cambiano in fretta: quando un decreto o una circolare modifica
                quanto scritto, aggiorniamo l'articolo e indichiamo la data di ultimo aggiornamento
                in apertura. Se individui un errore, scrivici dalla pagina contatti: le correzioni
                sostanziali vengono segnalate in calce al pezzo.
              </p>
              <p>
                Edilizia 24 Ore è edito da Domus Group S.r.l. I contenuti hanno finalità informativa
                e non sostituiscono la consulenza di un professionista abilitato.
              </p>
            </div>
          </section>
        </article>
      </div>
    </>
  );
}
