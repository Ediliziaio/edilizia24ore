import { Link } from 'react-router';
import type { Crumb } from '@/lib/seo';

interface Props {
  crumbs: Crumb[];
}

export default function Breadcrumbs({ crumbs }: Props) {
  return (
    <nav aria-label="Percorso di navigazione (breadcrumb)" className="mb-3">
      <ol className="nota flex flex-wrap items-center gap-x-1.5">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.path} className="flex min-w-0 items-center gap-1.5">
              {i > 0 && <span aria-hidden="true">/</span>}
              {last ? (
                <span aria-current="page" className="line-clamp-1">
                  {c.name}
                </span>
              ) : (
                <Link to={c.path} className="font-medium text-ink hover:underline">
                  {c.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
