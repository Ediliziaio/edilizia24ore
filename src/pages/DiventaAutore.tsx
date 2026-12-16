import SeoHead from '@/components/SeoHead';
import Breadcrumbs from '@/components/Breadcrumbs';
import PaginaAutore, { DESCRIZIONE } from '@/components/autore/PaginaAutore';
import { SITE_URL } from '@/data/types';
import { breadcrumbLd } from '@/lib/seo';

export default function DiventaAutore() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Diventa autore', path: '/diventa-autore' },
  ];

  return (
    <>
      <SeoHead
        title="Diventa autore — Edilizia 24 Ore"
        description={DESCRIZIONE}
        canonical={`${SITE_URL}/diventa-autore`}
        jsonLd={[breadcrumbLd(crumbs)]}
      />
      <div className="mx-auto max-w-3xl px-4 py-10">
        <Breadcrumbs crumbs={crumbs} />
        <h1 className="mb-6 font-serif text-3xl font-bold text-ink sm:text-4xl">Diventa autore</h1>
        <PaginaAutore />
      </div>
    </>
  );
}
