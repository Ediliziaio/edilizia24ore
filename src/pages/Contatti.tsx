import SeoHead from '@/components/SeoHead';
import Breadcrumbs from '@/components/Breadcrumbs';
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

      <div className="mx-auto max-w-3xl px-4 py-10">
        <Breadcrumbs crumbs={crumbs} />

        <h1 className="font-serif text-3xl font-bold text-ink sm:text-4xl">Contatti</h1>
        <div className="article-body mt-6">
          <p>
            Per segnalazioni, correzioni, comunicati stampa e proposte di collaborazione puoi
            scrivere alla redazione usando il modulo qui sotto. Rispondiamo in genere entro due
            giorni lavorativi. Per le inserzioni seleziona “Pubblicità o articolo sponsorizzato”.
          </p>
        </div>

        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <section aria-labelledby="redazione-heading" className="rounded-md bg-neutral-50 p-5">
            <h2 id="redazione-heading" className="font-serif text-lg font-bold text-ink">
              Redazione
            </h2>
            <dl className="mt-3 space-y-2 text-sm text-neutral-700">
              <div>
                <dt className="font-semibold">Email redazione</dt>
                <dd>redazione@edilizia24ore.it</dd>
              </div>
              <div>
                <dt className="font-semibold">Ufficio stampa</dt>
                <dd>stampa@edilizia24ore.it</dd>
              </div>
              <div>
                <dt className="font-semibold">Pubblicità</dt>
                <dd>advertising@edilizia24ore.it</dd>
              </div>
              <div>
                <dt className="font-semibold">Editore</dt>
                <dd>Domus Group S.r.l. — P.IVA 13132010961</dd>
              </div>
              <div>
                <dt className="font-semibold">Sede legale</dt>
                <dd>Via Aurelio Saffi 29, 20123 Milano (MI)</dd>
              </div>
              <div>
                <dt className="font-semibold">PEC</dt>
                <dd>domusgroupsrl@legalmail.it</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="modulo-heading">
            <h2 id="modulo-heading" className="font-serif text-lg font-bold text-ink">
              Scrivici
            </h2>
            <ContactForm />
          </section>
        </div>
      </div>
    </>
  );
}
