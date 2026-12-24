import { useEffect, useState } from 'react';

/** Build day (YYYY-MM-DD), injected by Vite — see `define` in vite.config.ts. */
declare const __BUILD_DAY__: string;

/**
 * Data di oggi in Italia (AAAA-MM-GG).
 *
 * Le pagine sono pre-generate: server e primo render del browser partono dallo
 * stesso giorno di compilazione, così l'idratazione combacia; subito dopo entra
 * la data vera di chi legge.
 */
export function useOggi(): string {
  const [oggi, setOggi] = useState(__BUILD_DAY__);
  useEffect(() => {
    setOggi(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date()));
  }, []);
  return oggi;
}
