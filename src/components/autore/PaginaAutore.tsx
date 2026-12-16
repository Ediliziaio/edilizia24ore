import type { CSSProperties } from "react";
import ModuloAutore from "./ModuloAutore";
import "./modulo-autore.css";

interface Sezione {
  titolo: string;
  testo?: string[];
  elenco?: string[];
  /** true: l'elenco è una sequenza di passaggi. */
  passaggi?: boolean;
}

/** Candidature degli autori: i testi sono di questa testata, il modulo arriva al CRM. */
export const DESCRIZIONE = "Bonus edilizi e fisco della casa: candidati come autore di Edilizia 24 Ore. Profili richiesti, regole editoriali e modulo di candidatura.";

const INTRO = "Detrazioni, cessioni, scadenze, controlli: chi ci legge deve prendere decisioni che costano. Cerchiamo autori capaci di spiegare il fisco della casa senza sbagliare una data.";

const PRIMA: Sezione[] = [
  {
    titolo: "Profili che valutiamo",
    testo: [
      "Commercialisti, consulenti fiscali, tecnici asseveratori, esperti di CAF e patronati, avvocati tributaristi, giornalisti economici. Per i temi fiscali chiediamo di indicare l’iscrizione all’albo o il ruolo, così da poterlo riportare accanto alla firma."
    ]
  },
  {
    titolo: "Aree di cui ci occupiamo",
    elenco: [
      "Bonus ristrutturazione, Ecobonus e Sismabonus",
      "Barriere architettoniche, mobili e altri incentivi",
      "Dichiarazione dei redditi, bonifici e documenti",
      "Controlli, errori formali e rimedi",
      "IVA agevolata e contratti con le imprese"
    ]
  }
];

const DOPO: Sezione[] = [
  {
    titolo: "Standard richiesti",
    testo: [
      "Ogni affermazione su aliquote, limiti o scadenze deve rimandare alla legge, a una circolare o a un interpello. Un articolo con un riferimento che non torna si ferma finché non è chiarito."
    ],
    elenco: [
      "Testo inedito e scritto personalmente",
      "Esempi con numeri verificabili",
      "Disponibilità ad aggiornare il pezzo se cambia la norma",
      "Dichiarazione di eventuali conflitti d’interesse"
    ]
  },
  {
    titolo: "Esame e pubblicazione",
    testo: [
      "Le candidature sono lette dalla redazione, che risponde via email quando la proposta rientra nel piano editoriale. Dopo l’accordo su contenuto e consegna, l’articolo viene revisionato e pubblicato con nome, qualifica e profilo dell’autore.",
      "L’invio del modulo non obbliga a pubblicare. L’aspetto economico, quando previsto, viene definito prima dell’incarico."
    ]
  }
];

function Sezioni({ voci }: { voci: Sezione[] }) {
  return voci.map(({ titolo, testo, elenco, passaggi }) => {
    const Elenco = passaggi ? "ol" : "ul";
    return (
      <section key={titolo}>
        <h2 className="font-serif font-bold">{titolo}</h2>
        {testo?.map((t) => <p key={t}>{t}</p>)}
        {elenco && <Elenco>{elenco.map((v) => <li key={v}>{v}</li>)}</Elenco>}
      </section>
    );
  });
}

export default function PaginaAutore() {
  return (
    <div className="da" style={{ "--ma-colore": "#111111" } as CSSProperties}>
      <p className="da-intro">{INTRO}</p>
      <a className="da-salta" href="#candidatura">Vai al modulo</a>
      <Sezioni voci={PRIMA} />
      <h2 className="font-serif font-bold">Invia la candidatura</h2>
      <ModuloAutore
        formId="c9263a68-9320-4b8c-b2ab-f58b2c945301"
        argomenti={["Bonus ristrutturazione","Ecobonus e Sismabonus","Dichiarazione dei redditi","Controlli e sanzioni","IVA e contratti"]}
        esempio="Es. Bonifico parlante sbagliato: in quali casi si può rimediare, con quale dichiarazione dell’impresa e cosa dice la prassi."
        privacyHref="/privacy-policy"
        colore="#111111"
      />
      <Sezioni voci={DOPO} />
    </div>
  );
}
