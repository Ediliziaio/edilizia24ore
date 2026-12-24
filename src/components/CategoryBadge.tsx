import type { ArticleCategory, NewsSubcategory } from '@/data/types';
import { CATEGORY_LABELS } from '@/data/types';

interface Props {
  category: ArticleCategory;
  subcategory?: NewsSubcategory;
}

/** Sezione dell'articolo: sempre lo stesso segno, qualunque sia la sezione. */
export default function CategoryBadge({ category, subcategory }: Props) {
  return <span className="nota">{subcategory ?? CATEGORY_LABELS[category]}</span>;
}
