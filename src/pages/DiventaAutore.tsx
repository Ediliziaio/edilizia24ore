import SeoHead from '@/components/SeoHead';
import PaginaServizio from '@/components/PaginaServizio';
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
      <PaginaServizio crumbs={crumbs} titolo="Diventa autore">
        <PaginaAutore />
      </PaginaServizio>
    </>
  );
}
