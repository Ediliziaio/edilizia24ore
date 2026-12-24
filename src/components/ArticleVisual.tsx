import type { Article } from '@/data/types';
import webpImages from '@/data/webp-images.json';

const availableWebpImages = new Set(webpImages);

interface Props {
  article: Article;
  className?: string;
  /**
   * Article-page hero only: load eagerly with high fetch priority (LCP).
   * Everywhere else the image is lazy-loaded.
   */
  priority?: boolean;
  /**
   * Rendered width hint for `sizes`. Cards are ~400px wide, the article hero
   * spans the content column: without this every card would download the
   * 1200px file (the homepage alone pulled ~2.7 MB of images).
   */
  sizes?: string;
}

/** Include soltanto le varianti responsive presenti, mantenendo il JPEG originale. */
function webpSrcSet(src: string): string | undefined {
  const m = src.match(/^\/images\/articoli\/(.+)\.jpg$/);
  if (!m) return undefined;
  const srcSet = [400, 800, 1200]
    .map((width) => ({ src: `/images/articoli/r/${m[1]}-${width}.webp`, width }))
    .filter(({ src }) => availableWebpImages.has(src))
    .map(({ src, width }) => `${src} ${width}w`)
    .join(', ');
  return srcSet || undefined;
}

/**
 * Editorial hero visual: renders the real article image when available
 * (1200x675, width/height set to avoid CLS), otherwise falls back to a
 * plain SVG placeholder with the section name.
 */
export default function ArticleVisual({
  article,
  className = '',
  priority = false,
  sizes = '(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw',
}: Props) {
  if (article.image) {
    const srcSet = webpSrcSet(article.image.src);
    const img = (
      <img
        src={article.image.src}
        alt={article.image.alt}
        width={1200}
        height={675}
        loading={priority ? 'eager' : 'lazy'}
        {...(priority ? { fetchPriority: 'high' as const } : {})}
        decoding={priority ? 'sync' : 'async'}
        className={`object-cover ${className}`}
      />
    );
    // WebP with the original JPEG as fallback; og:image keeps pointing at the JPEG.
    return srcSet ? (
      <picture>
        <source type="image/webp" srcSet={srcSet} sizes={sizes} />
        {img}
      </picture>
    ) : (
      img
    );
  }

  // Senza immagine: il solo nome della sezione su nero.
  const etichetta = article.category === 'news' ? (article.subcategory ?? 'News') : article.category.replace('top-', 'Top ');
  return (
    <svg
      viewBox="0 0 160 90"
      className={className}
      role="img"
      aria-label={`Immagine di categoria: ${article.category === 'news' ? `News — ${article.subcategory ?? ''}` : article.category.toUpperCase().replace('-', ' ')}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="160" height="90" fill="#0b0b0b" />
      <text x="12" y="76" fontWeight="800" fontSize="16" fill="#ffffff" style={{ fontStretch: '74%' }}>
        {etichetta}
      </text>
    </svg>
  );
}
