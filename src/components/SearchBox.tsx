import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';

interface SearchBoxProps {
  /** input id (unique per instance on the page) */
  id?: string;
  size?: 'sm' | 'lg';
  autoFocus?: boolean;
  /** Controlled value (instant search on /cerca). Omit for internal state. */
  value?: string;
  onValueChange?: (value: string) => void;
  defaultValue?: string;
  /** Called after a submit (e.g. to close a dropdown / mobile menu). */
  onSubmitted?: (query: string) => void;
  placeholder?: string;
}

/**
 * Site search box. Renders a real GET form (action="/cerca", name="q") so it
 * works even without JS and matches the WebSite SearchAction JSON-LD; with JS
 * the submit is intercepted and routed client-side to /cerca?q=...
 */
export default function SearchBox({
  id = 'site-search',
  size = 'sm',
  autoFocus = false,
  value,
  onValueChange,
  defaultValue = '',
  onSubmitted,
  placeholder = 'Cerca articoli, bonus, guide…',
}: SearchBoxProps) {
  const navigate = useNavigate();
  const [internal, setInternal] = useState(defaultValue);
  const controlled = value !== undefined;
  const query = controlled ? value : internal;

  const handleChange = (next: string) => {
    if (!controlled) setInternal(next);
    onValueChange?.(next);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    onSubmitted?.(q);
    navigate(q ? `/cerca?q=${encodeURIComponent(q)}` : '/cerca');
  };

  const large = size === 'lg';

  return (
    <form
      action="/cerca"
      method="get"
      role="search"
      onSubmit={handleSubmit}
      className="flex w-full items-stretch"
    >
      <label htmlFor={id} className="sr-only">
        Cerca nel sito
      </label>
      <input
        id={id}
        name="q"
        type="search"
        autoComplete="off"
        autoFocus={autoFocus}
        value={query}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={placeholder}
        className={`campo flex-1 ${large ? 'text-[18px]' : ''}`}
      />
      <button
        type="submit"
        aria-label="Avvia la ricerca"
        className={`bottone shrink-0 ${large ? 'px-7' : 'px-4'}`}
      >
        Cerca
      </button>
    </form>
  );
}
