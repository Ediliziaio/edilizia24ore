import { Link } from 'react-router';
import { prossimeScadenze } from '@/data/scadenze';
import { useOggi } from '@/hooks/use-oggi';
import { articleUrl, partiData } from '@/lib/seo';
import { getArticleBySlug } from '@/data/articles';

interface Props {
  /** fascia = tutta larghezza sotto il menu · colonna = riquadro laterale */
  forma: 'fascia' | 'colonna';
}

/**
 * Prossime date utili, ognuna con l'articolo che la riporta.
 *
 * Il server scrive l'elenco del giorno di pubblicazione; se nel frattempo una
 * data è passata, il browser toglie quella voce e le altre si dividono lo
 * spazio: nella fascia non resta un posto vuoto. Finite le date, l'elemento non
 * si mostra.
 */
export default function Scadenzario({ forma }: Props) {
  const voci = prossimeScadenze(useOggi());
  if (!voci.length) return null;

  return (
    <section className={forma === 'fascia' ? 'scad scad-fascia' : 'scad scad-colonna'} aria-label="Scadenzario">
      <div>
        <h2 className="scad-tit">Scadenzario</h2>
        <p className="scad-nota">Date riportate nei nostri articoli</p>
      </div>
      <ol className="scad-elenco">
        {voci.map((v) => {
          const d = partiData(v.data);
          const articolo = getArticleBySlug(v.slug)!;
          return (
            <li key={v.data + v.slug}>
              <Link to={articleUrl(articolo)} className="scad-voce">
                <time dateTime={v.data} className="scad-data">
                  <span className="scad-giorno">{d.giorno}</span>{' '}
                  <span className="scad-mese">
                    {forma === 'fascia' ? (
                      <>
                        <span className="hidden lg:block">{d.settimana}</span>
                        <span className="hidden lg:block">
                          {d.mese} {d.anno}
                        </span>
                        <span className="lg:hidden">
                          {d.meseBreve} {d.anno}
                        </span>
                      </>
                    ) : (
                      `${d.meseBreve} ${d.anno}`
                    )}
                  </span>
                </time>
                <span className="block min-w-0">
                  <span className="scad-tema">{v.tema}</span>
                  <span className="scad-testo">{v.testo}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
