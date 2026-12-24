import { useMemo } from 'react';
import SeoHead from '@/components/SeoHead';
import Breadcrumbs from '@/components/Breadcrumbs';
import TestataSezione from '@/components/TestataSezione';
import SectionHeading from '@/components/SectionHeading';
import { Forte, Piccolo } from '@/components/Pezzi';
import AdSlot from '@/components/AdSlot';
import { getByCategory } from '@/data/articles';
import { GUIDE_DESCRIPTION, GUIDE_H1 } from '@/data/types';
import { absoluteUrl, articleUrl, breadcrumbLd, extractRankedList } from '@/lib/seo';
import type { Article } from '@/data/types';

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

  // In testa a ogni gruppo la guida più recente con la classifica scritta nel testo.
  const primaTop10 = top10.find((a) => extractRankedList(a).length) ?? top10[0];
  const primaTop5 = top5.find((a) => extractRankedList(a).length) ?? top5[0];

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
          <div>
            {primaTop10 && (
              <Forte article={primaTop10} forma="dentro" h="tit-xl">
                <Primi article={primaTop10} />
              </Forte>
            )}
            <div className="file-4 file-foto">
              {top10.filter((a) => a !== primaTop10).map((a) => (
                <Piccolo key={a.slug} article={a} />
              ))}
            </div>
          </div>
        </section>

        <AdSlot id="leaderboard-guide" format="leaderboard" className="mb-8" />

        <section aria-labelledby="guide-top5-heading">
          <SectionHeading id="guide-top5-heading" title="Top 5 — Le selezioni rapide" as="h2" />
          <div>
            {primaTop5 && (
              <Forte article={primaTop5} forma="fianco" h="tit-xl">
                <Primi article={primaTop5} />
              </Forte>
            )}
            <div className="file-5 file-foto">
              {top5.filter((a) => a !== primaTop5).map((a) => (
                <Piccolo key={a.slug} article={a} />
              ))}
            </div>
          </div>
        </section>
        </TestataSezione>
      </div>
    </>
  );
}

/** Le prime voci della classifica, così come sono scritte nell'articolo. */
function Primi({ article }: { article: Article }) {
  const voci = extractRankedList(article).slice(0, 5);
  if (!voci.length) return null;
  return (
    <ol className="primi">
      {voci.map((v, i) => (
        <li key={v}>
          <span aria-hidden="true">{i + 1}</span>
          {v.replace(/\s*\([^)]*\)\.?$/, '')}
        </li>
      ))}
    </ol>
  );
}
