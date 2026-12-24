import { Link } from 'react-router';
import { ePagato } from '@/lib/cifre';
import type { Article } from '@/data/types';
import { articles } from '@/data/articles';
import { haFoto } from '@/lib/copertine';
import { articleUrl, formatDateIT, oraIT, partiData } from '@/lib/seo';
import CategoryBadge from './CategoryBadge';
import ArticleVisual from './ArticleVisual';

/** L'anno dell'ultimo articolo uscito: nelle date si scrive solo l'anno diverso da questo. */
const ANNO = articles[0]?.publishedAt.slice(0, 4);

/** «18 dicembre»; con l'anno solo se non è quello in corso. L'ora sta nel flusso e nell'articolo. */
export function Quando({ article, className = 'quando' }: { article: Article; className?: string }) {
  const d = partiData(article.publishedAt);
  return (
    <time dateTime={article.publishedAt} className={className}>
      {d.anno === ANNO ? `${d.giorno} ${d.mese}` : formatDateIT(article.publishedAt)}
    </time>
  );
}

/** Il giorno in grande, a sinistra delle righe. Sotto: il giorno della settimana, o mese e anno. */
export function DataColonna({ iso, sotto }: { iso: string; sotto: 'settimana' | 'mese' }) {
  const d = partiData(iso);
  return (
    <time dateTime={iso} className="giornata-data">
      <span className="giornata-num">{d.giorno}</span>{' '}
      <span className="giornata-mese">
        {sotto === 'settimana' ? d.settimana.slice(0, 3) : `${d.meseBreve} ${d.anno}`}
      </span>
    </time>
  );
}

export function Sponsor({ article }: { article: Article }) {
  if (!ePagato(article)) return null;
  return (
    <p className="sponsor">Contenuto sponsorizzato{article.sponsor && ` · ${article.sponsor}`}</p>
  );
}

interface Props {
  article: Article;
  /**
   * default = foto, titolo e sommario · lancio = ora e titolo, per il flusso
   * compact = data e titolo · horizontal = riga di elenco con la data in colonna
   * mini = foto piccola e titolo
   */
  variant?: 'default' | 'lancio' | 'compact' | 'horizontal' | 'mini';
  /** horizontal: scrive anche la sezione (ricerca e argomenti) */
  conSezione?: boolean;
}

export default function ArticleCard({ article, variant = 'default', conSezione = false }: Props) {
  const url = articleUrl(article);
  const foto = haFoto(article);

  if (variant === 'lancio') {
    const ora = oraIT(article.publishedAt);
    return (
      <article className="lancio">
        <div className="lancio-testa">
          {ora && (
            <time dateTime={article.publishedAt} className="quando">
              {ora}
            </time>
          )}
          <CategoryBadge category={article.category} subcategory={article.subcategory} />
        </div>
        <Sponsor article={article} />
        <Link to={url} className="block">
          <h3 className="tit-s">{article.title}</h3>
        </Link>
      </article>
    );
  }

  if (variant === 'compact') {
    return (
      <article className="border-t border-neutral-300 py-3 first:border-t-0 first:pt-1">
        <Sponsor article={article} />
        <Link to={url} className="block">
          <h3 className="tit-xs">{article.title}</h3>
        </Link>
        <p className="mt-1">
          <Quando article={article} />
        </p>
      </article>
    );
  }

  if (variant === 'mini') {
    return (
      <article className="flex items-start gap-4 border-t border-neutral-300 py-3 first:border-t-0 first:pt-1">
        {foto && (
          <Link to={url} className="w-[112px] shrink-0" aria-label={`Leggi: ${article.title}`} tabIndex={-1}>
            <ArticleVisual article={article} sizes="112px" className="aspect-[16/9] w-full" />
          </Link>
        )}
        <div className="min-w-0">
          <Sponsor article={article} />
          <Link to={url} className="block">
            <h4 className="tit-xs">{article.title}</h4>
          </Link>
          <p className="nota mt-1">{article.readingTime} min di lettura</p>
        </div>
      </article>
    );
  }

  if (variant === 'horizontal') {
    return (
      <article className="riga" data-foto={foto ? 'si' : 'no'}>
        <DataColonna iso={article.publishedAt} sotto="mese" />
        <div className="min-w-0">
          <Sponsor article={article} />
          <Link to={url} className="block">
            <h3 className="tit-m">{article.title}</h3>
          </Link>
          <p className="somm mt-1.5">{article.excerpt}</p>
          <p className="nota mt-1.5">
            {conSezione && (
              <>
                <CategoryBadge category={article.category} subcategory={article.subcategory} />
                {' · '}
              </>
            )}
            {article.readingTime} min di lettura
          </p>
        </div>
        {foto && (
          <Link to={url} className="riga-foto" aria-label={`Leggi: ${article.title}`} tabIndex={-1}>
            <ArticleVisual article={article} sizes="208px" className="aspect-[16/9] w-full" />
          </Link>
        )}
      </article>
    );
  }

  return (
    <article className="scheda" data-foto={foto ? 'si' : 'no'}>
      {foto && (
        <Link to={url} aria-label={`Leggi: ${article.title}`} tabIndex={-1}>
          <ArticleVisual article={article} className="aspect-[4/3] w-full sm:aspect-[16/9]" />
        </Link>
      )}
      <div className="min-w-0">
        <Sponsor article={article} />
        <Link to={url} className="block">
          <h3 className="tit-s">{article.title}</h3>
        </Link>
        <p className={`somm mt-1.5 ${foto ? 'line-clamp-3' : ''}`}>{article.excerpt}</p>
        <p className="mt-1.5 flex flex-wrap gap-x-3">
          <Quando article={article} />
          <span className="nota">{article.readingTime} min di lettura</span>
        </p>
      </div>
    </article>
  );
}
