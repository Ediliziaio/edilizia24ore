import { useMemo } from 'react';
import SeoHead from '@/components/SeoHead';
import Breadcrumbs from '@/components/Breadcrumbs';
import TestataSezione from '@/components/TestataSezione';
import SectionHeading from '@/components/SectionHeading';
import ArticleCard from '@/components/ArticleCard';
import AdSlot from '@/components/AdSlot';
import { getByCategory } from '@/data/articles';
import { GUIDE_DESCRIPTION, GUIDE_H1 } from '@/data/types';
import { absoluteUrl, articleUrl, breadcrumbLd } from '@/lib/seo';

const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'Guide e Classifiche', path: '/guide' },
];

/**
 * "Guide e Classifiche" hub: lists all Top 10 and Top 5 articles in two sections.
 * Rendered at /guide and at the legacy /categoria/top-10 and /categoria/top-5
 * URLs (canonical always points to /guide, so old links never 404).
 */
export default function GuideHub() {
  const top10 = useMemo(() => getByCategory('top-10'), []);
  const top5 = useMemo(() => getByCategory('top-5'), []);

  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: GUIDE_H1,
        description: GUIDE_DESCRIPTION,
        url: absoluteUrl('/guide'),
        inLanguage: 'it-IT',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: [...top10, ...top5].map((a, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: absoluteUrl(articleUrl(a)),
            name: a.title,
          })),
        },
      },
      breadcrumbLd(CRUMBS),
    ],
    [top10, top5],
  );

  return (
    <>
      <SeoHead
        title={GUIDE_H1}
        description={GUIDE_DESCRIPTION.slice(0, 158)}
        canonical={absoluteUrl('/guide')}
        keywords={['guide edilizia', 'classifiche top 10', 'top 5 edilizia', 'migliori prodotti costruzioni 2026']}
        jsonLd={jsonLd}
      />

      <div className="gabbia pb-4 pt-4">
        <Breadcrumbs crumbs={CRUMBS} />

        <TestataSezione
          titolo={GUIDE_H1}
          descrizione={GUIDE_DESCRIPTION}
          conteggio={
            <>
              {top10.length + top5.length} guide pubblicate: {top10.length} classifiche Top 10 e {top5.length}{' '}
              selezioni Top 5
            </>
          }
        >

        <section aria-labelledby="guide-top10-heading" className="mb-8">
          <SectionHeading id="guide-top10-heading" title="Top 10 — Le classifiche complete" as="h2" />
          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {top10.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>

        <AdSlot id="leaderboard-guide" format="leaderboard" className="mb-8" />

        <section aria-labelledby="guide-top5-heading">
          <SectionHeading id="guide-top5-heading" title="Top 5 — Le selezioni rapide" as="h2" />
          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {top5.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
        </TestataSezione>
      </div>
    </>
  );
}
