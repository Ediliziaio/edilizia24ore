import SeoHead from '@/components/SeoHead';
import PaginaServizio from '@/components/PaginaServizio';
import { SITE_URL } from '@/data/types';
import { breadcrumbLd } from '@/lib/seo';
import ContactForm from '../components/ContactForm';

export default function Contatti() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contatti', path: '/contatti' },
  ];

  return (
    <>
      <SeoHead
        title="Contatti — Edilizia 24 Ore"
        description="Contatta la redazione di Edilizia 24 Ore: segnalazioni, correzioni, ufficio stampa, proposte commerciali e pubblicità sul magazine dell'edilizia."
        canonical={`${SITE_URL}/contatti`}
        jsonLd={[breadcrumbLd(crumbs)]}
      />

      <PaginaServizio crumbs={crumbs} titolo="Contatti">          <p>
            Per segnalazioni, correzioni, comunicati stampa e proposte di collaborazione puoi
            scrivere alla redazione usando il modulo qui sotto. Rispondiamo in genere entro due
            giorni lavorativi. Per le inserzioni seleziona “Pubblicità o articolo sponsorizzato”.
          </p>

        <div className="grid gap-x-12 gap-y-8 !mt-6 xl:grid-cols-[minmax(0,1fr)_260px]">
          <section aria-labelledby="redazione-heading" className="xl:order-last">
            <h2 id="redazione-heading">
              Redazione
            </h2>
            <dl className="dati">
              <div>
                <dt>Email redazione</dt>
                <dd>redazione@edilizia24ore.it</dd>
              </div>
              <div>
                <dt>Ufficio stampa</dt>
                <dd>stampa@edilizia24ore.it</dd>
              </div>
              <div>
                <dt>Pubblicità</dt>
                <dd>advertising@edilizia24ore.it</dd>
              </div>
              <div>
                <dt>Editore</dt>
                <dd>Domus Group S.r.l. — P.IVA 13132010961</dd>
              </div>
              <div>
                <dt>Sede legale</dt>
                <dd>Via Aurelio Saffi 29, 20123 Milano (MI)</dd>
              </div>
              <div>
                <dt>PEC</dt>
                <dd>domusgroupsrl@legalmail.it</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="modulo-heading">
            <h2 id="modulo-heading">
              Scrivici
            </h2>
            <ContactForm />
          </section>
        </div>
      </PaginaServizio>
    </>
  );
}
