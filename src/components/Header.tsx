import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { useOggi } from '@/hooks/use-oggi';
import { partiData } from '@/lib/seo';
import Marchio from './Marchio';
import SearchBox from './SearchBox';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/categoria/news', label: 'News' },
  { to: '/categoria/bonus-fisco', label: 'Bonus & Fisco' },
  { to: '/categoria/normative', label: 'Normative' },
  { to: '/categoria/mercato', label: 'Mercato' },
  { to: '/categoria/innovazione', label: 'Innovazione' },
  { to: '/categoria/sostenibilita', label: 'Sostenibilità' },
  { to: '/guide', label: 'Guide' },
  { to: '/calcolatore-bonus-edilizi', label: 'Calcolatore bonus' },
];

const SECONDARY_ITEMS = [
  { to: '/chi-siamo', label: 'Chi siamo' },
  { to: '/diventa-autore', label: 'Diventa autore' },
  { to: '/contatti', label: 'Contatti' },
];

const PULSANTE = 'inline-flex h-11 w-11 items-center justify-center text-ink lg:hidden';

export default function Header() {
  const [aperto, setAperto] = useState<'menu' | 'ricerca' | null>(null);
  const { pathname } = useLocation();
  const menu = useRef<HTMLDivElement>(null);
  const oggi = useOggi();
  const data = partiData(oggi);

  const chiudi = () => setAperto(null);

  // Sul telefono il menu scorre: la voce della pagina aperta deve essere in vista.
  useEffect(() => {
    const riga = menu.current;
    const voce = riga?.querySelector<HTMLElement>('[aria-current="page"]');
    if (riga && voce) riga.scrollLeft = voce.offsetLeft - riga.offsetLeft - 16;
  }, [pathname]);

  return (
    <>
      <header className="bg-white">
        <div className="gabbia flex items-center justify-between gap-4 py-2 md:py-2.5">
          <Link to="/" aria-label="Edilizia 24 Ore — home page" className="shrink-0">
            <Marchio />
          </Link>

          <div className="hidden lg:block">
            <div className="mb-1 flex items-baseline justify-end gap-5 text-[15px]">
              <time dateTime={oggi} className="font-semibold text-brand">
                {data.settimana} {data.giorno} {data.mese} {data.anno}
              </time>
              {SECONDARY_ITEMS.map((item) => (
                <Link key={item.to} to={item.to} className="font-medium text-ink hover:underline">
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="ricerca-testata ml-auto w-[380px]">
              <SearchBox id="header-search" />
            </div>
          </div>

          <div className="-mr-2 flex shrink-0 lg:hidden">
            <button
              type="button"
              className={PULSANTE}
              aria-label={aperto === 'ricerca' ? 'Chiudi la ricerca' : 'Apri la ricerca nel sito'}
              aria-expanded={aperto === 'ricerca'}
              onClick={() => setAperto((v) => (v === 'ricerca' ? null : 'ricerca'))}
            >
              <svg width="24" height="24" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="2" />
                <path d="m12.8 12.8 4.7 4.7" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
            <button
              type="button"
              className={PULSANTE}
              aria-label={aperto === 'menu' ? 'Chiudi menu di navigazione' : 'Apri menu di navigazione'}
              aria-expanded={aperto === 'menu'}
              onClick={() => setAperto((v) => (v === 'menu' ? null : 'menu'))}
            >
              <svg width="24" height="24" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                {aperto === 'menu' ? (
                  <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2" />
                ) : (
                  <path d="M2 5h16M2 10h16M2 15h16" stroke="currentColor" strokeWidth="2" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {aperto === 'ricerca' && (
          <div className="gabbia pb-3 lg:hidden">
            <SearchBox id="mobile-menu-search" autoFocus onSubmitted={chiudi} />
          </div>
        )}

        {aperto === 'menu' && (
          <nav aria-label="Navigazione mobile" className="gabbia pb-3 lg:hidden">
            <ul className="grid grid-cols-2 gap-x-6">
              {[...NAV_ITEMS, ...SECONDARY_ITEMS].map((item) => (
                <li key={item.to} className="border-t border-neutral-300">
                  <Link
                    to={item.to}
                    onClick={chiudi}
                    className="flex min-h-11 items-center text-[16px] font-semibold text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <div className="barra">
        <nav aria-label="Navigazione principale" className="gabbia">
          <div className="menu" ref={menu}>
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'}>
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </>
  );
}
