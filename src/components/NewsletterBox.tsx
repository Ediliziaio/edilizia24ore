import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { CRM_FORM_ID } from '@/data/types';
import { inviaLead } from '@/lib/eicLead';

/**
 * Le iscrizioni vanno al CRM di Edilizia in Cloud (con la campagna di
 * provenienza). localStorage serve solo a ricordare al lettore che è già
 * iscritto: il dato vero sta nel CRM.
 */
const STORAGE_KEY = 'e24-newsletter';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = 'idle' | 'loading' | 'success' | 'error';

interface StoredSubscription {
  email: string;
  ts: string;
}

function readStoredSubscription(): StoredSubscription | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredSubscription;
    return typeof parsed?.email === 'string' ? parsed : null;
  } catch {
    return null;
  }
}

export default function NewsletterBox() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  /** Iscrizione già presente da una visita precedente (null durante SSR/prerender). */
  const [stored, setStored] = useState<StoredSubscription | null>(null);

  // Ripristina l'iscrizione salvata — solo lato client, niente mismatch SSR.
  useEffect(() => {
    setStored(readStoredSubscription());
  }, []);

  const persistSubscription = (value: string) => {
    const record: StoredSubscription = { email: value, ts: new Date().toISOString() };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Storage pieno o bloccato: l'iscrizione resta valida per la sessione.
    }
    setStored(record);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const value = email.trim().toLowerCase();

    if (!EMAIL_RE.test(value)) {
      setError('Inserisci un indirizzo email valido (es. nome@esempio.it).');
      setStatus('error');
      return;
    }

    setError('');
    setStatus('loading');

    try {
      // Il successo si mostra solo quando il CRM ha accettato l'iscrizione.
      await inviaLead(CRM_FORM_ID, { email: value, tipo: 'newsletter' });
      persistSubscription(value);
      setStatus('success');
    } catch {
      // L'email resta nel campo: il lettore può riprovare senza riscriverla.
      setStatus('error');
      setError('Invio non riuscito. Riprova tra poco.');
    }
  };

  const handleUnsubscribe = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setStored(null);
    setStatus('idle');
    setEmail('');
  };

  const subscribed = stored !== null || status === 'success';

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="grid gap-x-12 gap-y-4 bg-neutral-100 p-5 md:grid-cols-2 md:p-7"
    >
      <div>
        <h2 id="newsletter-heading" className="tit-l">
          La newsletter dell'edilizia, ogni mattina
        </h2>
        <p className="somm mt-2">
          Bonus, normative, prezzi dei materiali e le classifiche della settimana: un'email al
          giorno con quello che conta davvero per chi costruisce e ristruttura. Gratuita.
        </p>
      </div>

      <div className="self-center">
        {subscribed ? (
          <div
            role="status"
            aria-live="polite"
            className="border-t-[3px] border-ink pt-3 text-[16px] text-ink"
          >
            {status === 'success' ? (
              <>
                <p className="font-semibold">Iscrizione registrata!</p>
                <p className="mt-1">
                  Grazie: da ora riceverai la newsletter all'indirizzo che hai indicato.
                </p>
              </>
            ) : (
              <>
                <p className="font-semibold">
                  Sei iscritto alla newsletter
                  {stored ? (
                    <>
                      {' '}
                      con <span className="font-normal">{stored.email}</span>
                    </>
                  ) : null}
                  .
                </p>
                <button
                  type="button"
                  onClick={handleUnsubscribe}
                  className="mt-1 min-h-10 text-[15px] font-semibold underline underline-offset-2"
                >
                  Annulla iscrizione
                </button>
              </>
            )}
          </div>
        ) : (
          <form className="flex flex-col gap-2 sm:flex-row sm:gap-0" onSubmit={handleSubmit} noValidate>
            <div className="flex-1 text-left">
              <label htmlFor="newsletter-email" className="sr-only">
                Indirizzo email
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'error') {
                    setStatus('idle');
                    setError('');
                  }
                }}
                placeholder="La tua email"
                aria-invalid={status === 'error' && !!error}
                aria-describedby={error ? 'newsletter-email-error' : undefined}
                disabled={status === 'loading'}
                className="campo disabled:opacity-60 aria-[invalid=true]:border-brand"
              />
              {error && (
                <p id="newsletter-email-error" role="alert" className="mt-1.5 text-[15px] font-semibold text-brand-dark">
                  {error}
                </p>
              )}
            </div>
            <button
              type="submit"
              disabled={status === 'loading'}
              className="bottone disabled:cursor-wait"
            >
              {status === 'loading' ? 'Iscrizione…' : 'Iscriviti gratis'}
            </button>
          </form>
        )}

        <p className="nota mt-2.5">
          Iscrivendoti accetti la nostra{' '}
          <Link to="/privacy-policy" className="collega">
            informativa privacy
          </Link>
          . Niente spam: puoi cancellarti in qualsiasi momento con un clic.
        </p>
      </div>
    </section>
  );
}
