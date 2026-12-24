import { Link } from 'react-router';
import SeoHead from '@/components/SeoHead';
import PaginaServizio from '@/components/PaginaServizio';
import { SITE_URL } from '@/data/types';
import { articles } from '@/data/articles';
import { absoluteUrl, articleUrl, breadcrumbLd, publisherOrganizationLd } from '@/lib/seo';

/**
 * Ranking methodology.
 *
 * The comparative rankings are what separates this site from a plain news
 * feed, so the criteria behind them are declared openly — including the
 * limits (desk research, not laboratory testing; indicative price ranges).
 * Stating what the method does NOT cover is part of the point.
 */
const CRITERIA = [
  {
    name: 'Prestazione tecnica dichiarata',
    detail:
      'Il dato di targa pubblicato dal produttore nella scheda tecnica: SCOP e refrigerante per le pompe di calore, conducibilità termica per gli isolanti, trasmittanza per i serramenti, rendimento per i generatori. È il criterio che pesa di più, perché è verificabile da chiunque sul documento del produttore.',
  },
  {
    name: 'Prezzo indicativo di mercato',
    detail:
      'Un intervallo, mai un prezzo secco: raccogliamo listini pubblici, preventivi circolanti e prezzi di rivenditori online al momento della stesura. Gli intervalli comprendono la fornitura e, dove indicato, la posa; variano per zona, sconti e periodo.',
  },
  {
    name: 'Punto di forza',
    detail:
      "La caratteristica per cui quel prodotto viene scelto rispetto agli altri della stessa fascia: efficienza reale, silenziosità, affidabilità, facilità di posa, assistenza sul territorio.",
  },
  {
    name: 'Destinazione d’uso ideale',
    detail:
      'Per chi ha senso: metratura, tipo di edificio, clima, budget. Serve a evitare la trappola del "migliore in assoluto", che in edilizia non esiste: esiste il più adatto a un contesto.',
  },
];

const LIMITS = [
  'Non sono prove di laboratorio. Non misuriamo i prodotti in condizioni controllate: confrontiamo dati dichiarati, documentazione tecnica e prezzi rilevati.',
  'I prezzi sono indicativi e datati. Cambiano per fornitore, zona, sconti e periodo: vanno sempre verificati con un preventivo.',
  "L'ordine non è una graduatoria assoluta. Riflette il peso dei criteri sopra applicati a un contesto d'uso tipico, dichiarato in ogni scheda.",
  'Non sostituiscono il progettista. Per dimensionamento, pratiche edilizie e detrazioni serve un tecnico abilitato.',
];

export default function Metodologia() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Metodologia delle classifiche', path: '/metodologia' },
  ];

  const rankings = articles.filter((a) => a.category === 'top-10' || a.category === 'top-5');
  const withTables = rankings.filter((a) => a.table);
  const url = `${SITE_URL}/metodologia`;

  const howToLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': url,
    name: 'Metodologia delle classifiche di Edilizia 24 Ore',
    description:
      'I criteri con cui Edilizia 24 Ore costruisce le classifiche comparative Top 10 e Top 5: prestazione tecnica dichiarata, prezzo indicativo, punto di forza, destinazione d’uso. Fonti, aggiornamenti e limiti del metodo.',
    inLanguage: 'it-IT',
    publisher: publisherOrganizationLd,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: CRITERIA.map((c) => c.name),
  };

  return (
    <>
      <SeoHead
        title="Metodologia delle classifiche"
        description="Come nascono le classifiche di Edilizia 24 Ore: i quattro criteri di confronto, le fonti usate, ogni quanto aggiorniamo e — soprattutto — che cosa il nostro metodo non è."
        canonical={url}
        keywords={[
          'metodologia classifiche edilizia',
          'come confrontiamo i prodotti',
          'criteri di valutazione',
        ]}
        jsonLd={[howToLd, breadcrumbLd(crumbs)]}
      />

      <PaginaServizio crumbs={crumbs} titolo="Come costruiamo le nostre classifiche">
          <div className="in-breve" role="note" aria-label="Risposta in breve">
            <p className="in-breve-tit">In breve</p>
            <p>
              Le {rankings.length} classifiche di Edilizia 24 Ore confrontano i prodotti su quattro
              criteri dichiarati — prestazione tecnica di targa, prezzo indicativo di mercato, punto
              di forza e destinazione d’uso — a partire da schede tecniche dei produttori, listini
              pubblici e fonti ufficiali. {withTables.length} classifiche riportano la tabella di
              confronto completa. Non sono prove di laboratorio e i prezzi sono intervalli
              indicativi.
            </p>
          </div>
            <p>
              Una classifica ha valore solo se si capisce come è stata fatta. Per questo pubblichiamo
              i criteri prima dei risultati: chi legge deve poter rifare il ragionamento, non fidarsi
              e basta. Se sei d’accordo con i pesi che diamo ai criteri, la classifica ti sarà utile;
              se il tuo contesto è diverso, saprai esattamente quale colonna guardare per riordinarla
              secondo le tue priorità.
            </p>

          <section aria-labelledby="criteri">
            <h2 id="criteri">
              I quattro criteri di confronto
            </h2>
            <ol>
              {CRITERIA.map((c, i) => (
                <li key={c.name} className="border-t border-neutral-300 py-3">
                  <h3 className="!mt-0 !mb-1">
                    {i + 1}. {c.name}
                  </h3>
                  <p>{c.detail}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="fonti">
            <h2 id="fonti">
              Quali fonti usiamo
            </h2>
              <p>
                Schede tecniche e manuali dei produttori per i dati di targa; listini pubblici e
                prezzi di rivenditori per gli intervalli di costo; Gazzetta Ufficiale, provvedimenti
                dell’Agenzia delle Entrate e documentazione ENEA per requisiti e incentivi; rapporti
                ANCE e dati Istat per il quadro di mercato. Quando un dato dipende da una norma,
                citiamo la norma.
              </p>
          </section>

          <section aria-labelledby="aggiornamento">
            <h2 id="aggiornamento">
              Ogni quanto aggiorniamo
            </h2>
              <p>
                Ogni classifica porta l’anno nel titolo e la data di ultimo aggiornamento in
                apertura. Rivediamo una classifica quando esce un modello rilevante, quando i prezzi
                si muovono in modo sensibile o quando cambia una norma che tocca requisiti o
                incentivi. Le correzioni sostanziali vengono segnalate in calce all’articolo.
              </p>
          </section>

          <section aria-labelledby="limiti">
            <h2 id="limiti">
              Che cosa questo metodo non è
            </h2>
            <ul>
              {LIMITS.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="pubblicita">
            <h2 id="pubblicita">
              Pubblicità e indipendenza editoriale
            </h2>
              <p>
                Gli spazi pubblicitari presenti sul sito sono contrassegnati dall’etichetta
                «Pubblicità» e i relativi link sono marcati come sponsorizzati. Sono separati dai
                contenuti editoriali: nessuna posizione in classifica è acquistabile.
              </p>
          </section>

          <section aria-labelledby="dove">
            <h2 id="dove">
              Dove vedere il metodo applicato
            </h2>
            <ul>
              {withTables.slice(0, 6).map((a) => (
                <li key={a.slug}>
                  <Link
                    to={articleUrl(a)}
                    className="collega"
                  >
                    {a.title}
                  </Link>
                </li>
              ))}
            </ul>
            <p>
              Tutte le classifiche sono raccolte nell’hub{' '}
              <Link to="/guide" className="collega">
                Guide e Classifiche
              </Link>
              . Se trovi un dato che non torna,{' '}
              <Link to="/contatti" className="collega">
                segnalacelo
              </Link>
              : le correzioni vengono pubblicate.
            </p>
          </section>
      </PaginaServizio>
    </>
  );
}

export const METODOLOGIA_URL = absoluteUrl('/metodologia');
