import { Link } from 'react-router';
import { articles } from '@/data/articles';
import { articleUrl } from '@/lib/seo';
import { resetConsent } from '@/lib/consent';
import { Quadrante } from './Marchio';

export default function Footer() {
  const latest = articles.slice(0, 5);

  return (
    <footer className="pie mt-4 bg-ink text-white">
      <div className="gabbia grid grid-cols-2 gap-x-8 gap-y-8 py-10 lg:grid-cols-[1.5fr_1fr_1.5fr_1.1fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <p className="mb-3 flex items-center gap-3 text-[26px] font-extrabold leading-none tracking-tight">
            <span className="block h-9 w-9 shrink-0">
              <Quadrante />
            </span>
            Edilizia 24 Ore
          </p>
          <p className="text-[15px] leading-normal text-neutral-300">
            Edilizia 24 Ore si occupa di bonus e fisco edilizio: detrazioni, Conto Termico, IVA
            agevolata e crediti d’imposta, con requisiti e scadenze spiegati per privati, imprese
            e tecnici.
          </p>
        </div>

        <nav aria-label="Categorie del sito">
          <h2 className="mb-2 text-[17px] font-bold text-white">Categorie</h2>
          <ul className="text-[15px] leading-snug">
            <li>
              <Link to="/categoria/news" className="pie-voce">
                News — Tutte le notizie
              </Link>
            </li>
            <li>
              <Link to="/categoria/bonus-fisco" className="pie-voce">
                Bonus &amp; Fisco
              </Link>
            </li>
            <li>
              <Link to="/categoria/normative" className="pie-voce">
                Normative
              </Link>
            </li>
            <li>
              <Link to="/categoria/mercato" className="pie-voce">
                Mercato
              </Link>
            </li>
            <li>
              <Link to="/categoria/innovazione" className="pie-voce">
                Innovazione
              </Link>
            </li>
            <li>
              <Link to="/categoria/sostenibilita" className="pie-voce">
                Sostenibilità
              </Link>
            </li>
            <li>
              <Link to="/guide" className="pie-voce">
                Guide e Classifiche
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Ultimi articoli pubblicati" className="max-lg:col-span-2 max-lg:order-1">
          <h2 className="mb-2 text-[17px] font-bold text-white">Ultimi articoli</h2>
          <ul className="text-[15px] leading-snug">
            {latest.map((a) => (
              <li key={a.slug}>
                <Link to={articleUrl(a)} className="pie-voce">
                  {a.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Informazioni sul progetto editoriale">
          <h2 className="mb-2 text-[17px] font-bold text-white">La redazione</h2>
          <ul className="text-[15px] leading-snug">
            <li>
              <Link to="/chi-siamo" className="pie-voce">
                Chi siamo — la redazione
              </Link>
            </li>
            <li>
              <Link to="/metodologia" className="pie-voce">
                Metodologia delle classifiche
              </Link>
            </li>
            <li>
              <Link to="/diventa-autore" className="pie-voce">
                Diventa autore
              </Link>
            </li>
            <li>
              <Link to="/contatti" className="pie-voce">
                Contatti e ufficio stampa
              </Link>
            </li>
            <li>
              <a href="/sitemap.xml" className="pie-voce">
                Mappa del sito
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Note legali e privacy">
          <h2 className="mb-2 text-[17px] font-bold text-white">Note legali</h2>
          <ul className="text-[15px] leading-snug">
            <li>
              <Link to="/privacy-policy" className="pie-voce">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/cookie-policy" className="pie-voce">
                Cookie Policy
              </Link>
            </li>
            <li>
              <Link to="/termini-e-condizioni" className="pie-voce">
                Termini e Condizioni
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={resetConsent}
                className="pie-voce"
              >
                Gestione cookie
              </button>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-neutral-700">
        <div className="gabbia py-5 text-[14px] leading-normal text-neutral-300">
          <p>
            Edilizia 24 Ore è un progetto editoriale di <strong>Domus Group S.r.l.</strong> · Sede
            legale: Via Aurelio Saffi 29, 20123 Milano (MI) · P.IVA 13132010961 · Capitale sociale
            20.000,00 € · PEC: domusgroupsrl@legalmail.it
          </p>
          <p className="mt-1">
            © 2026 Edilizia 24 Ore — Tutti i diritti riservati. Contenuti a scopo informativo, non
            costituiscono consulenza professionale.
          </p>
        </div>
      </div>
    </footer>
  );
}
