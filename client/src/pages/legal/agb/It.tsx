import { Link } from "wouter";

export default function AGBIt() {
  return (
    <div className="prose prose-slate max-w-none">

      {/* Articolo 1. Ambito di applicazione */}
      <h2 className="text-xl font-semibold mt-8 mb-4">Articolo 1. Ambito di applicazione</h2>
      <p className="text-muted-foreground mb-4">
        (1) Le presenti condizioni d'uso (di seguito «Condizioni generali») si applicano a tutti i contratti tra FinRobotics GmbH, rappresentata dagli amministratori Tobias Ferguson-Lämmle e Prof. Dr. Paul Pronobis, Pforzheimer Str. 112, 76275 Ettlingen, Germania (di seguito «Fornitore»), e il rispettivo studio di consulenza fiscale, impresa o lavoratore autonomo (di seguito «Cliente») relativi all'utilizzo della piattaforma FinRobotics e dei relativi agenti di intelligenza artificiale.
      </p>
      <p className="text-muted-foreground mb-4">
        (2) Le presenti Condizioni generali si rivolgono esclusivamente a imprenditori ai sensi del § 14 BGB (codice civile tedesco) o dell'art. 2082 del Codice Civile, in particolare studi di consulenza fiscale, imprese e lavoratori autonomi. FinRobotics non offre servizi ai consumatori.
      </p>
      <p className="text-muted-foreground mb-4">
        (3) Condizioni contrattuali del Cliente difformi, contrastanti o integrative non diventano parte del contratto, a meno che il Fornitore non ne accetti espressamente la validità per iscritto.
      </p>

      {/* Articolo 2. Descrizione dei servizi */}
      <h2 className="text-xl font-semibold mt-8 mb-4">Articolo 2. Descrizione dei servizi</h2>
      <p className="text-muted-foreground mb-4">
        (1) Il Fornitore mette a disposizione del Cliente agenti basati sull'intelligenza artificiale in modalità Software-as-a-Service (SaaS). Gli agenti supportano il Cliente nelle seguenti attività:
      </p>
      <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-1">
        <li>Sincronizzazione automatizzata dei dati bancari tramite PSD2 Open Banking</li>
        <li>Categorizzazione e abbinamento delle transazioni bancarie</li>
        <li>Preparazione della comunicazione con i clienti via e-mail dopo l'approvazione dello studio</li>
        <li>Elaborazione e abbinamento dei documenti contabili</li>
        <li>Predisposizione di documentazione contabile preparatoria</li>
      </ul>
      <p className="text-muted-foreground mb-4">
        (2) La piattaforma serve esclusivamente a supportare la contabilità e non sostituisce la consulenza fiscale, legale o economica. Le proposte di registrazione contabile, le categorizzazioni e le analisi generate dall'intelligenza artificiale non costituiscono consulenza fiscale e devono essere verificate dal Cliente o dal suo consulente fiscale sotto la propria responsabilità. La responsabilità per il corretto trattamento fiscale resta in capo al Cliente.
      </p>
      <p className="text-muted-foreground mb-4">
        (3) L'esatta gamma di funzionalità dipende dal piano tariffario di volta in volta scelto e dalla descrizione dei servizi aggiornata pubblicata sul sito web del Fornitore.
      </p>

      {/* Articolo 3. Conclusione del contratto */}
      <h2 className="text-xl font-semibold mt-8 mb-4">Articolo 3. Conclusione del contratto</h2>
      <p className="text-muted-foreground mb-4">
        (1) Il contratto è concluso tra il Fornitore e il Cliente (B2B). Il Cliente garantisce di essere legittimato a concludere il contratto e, qualora agisca in nome di un'impresa o di uno studio, di avere il potere di rappresentarli.
      </p>
      <p className="text-muted-foreground mb-4">
        (2) La presentazione dei servizi sul sito web non costituisce un'offerta giuridicamente vincolante, bensì un invito a presentare un'offerta (invitatio ad offerendum).
      </p>
      <p className="text-muted-foreground mb-4">
        (3) Con la registrazione sulla piattaforma, il Cliente presenta un'offerta vincolante per la conclusione di un contratto di utilizzo. Il contratto si conclude con la conferma della registrazione da parte del Fornitore.
      </p>

      {/* Articolo 4. Obblighi del Cliente */}
      <h2 className="text-xl font-semibold mt-8 mb-4">Articolo 4. Obblighi del Cliente</h2>
      <p className="text-muted-foreground mb-4">
        (1) Il Cliente è tenuto a fornire informazioni complete e corrette al momento della registrazione e durante l'utilizzo della piattaforma e a mantenerle aggiornate.
      </p>
      <p className="text-muted-foreground mb-4">
        (2) Il Cliente deve mantenere segrete le proprie credenziali di accesso e proteggerle dall'accesso di terzi non autorizzati. In caso di sospetto uso improprio delle credenziali di accesso, il Fornitore deve esserne informato senza indugio.
      </p>
      <p className="text-muted-foreground mb-4">
        (3) Il Cliente è tenuto a informare i propri clienti in merito all'utilizzo della piattaforma FinRobotics e al relativo trattamento dei dati e a ottenere i consensi necessari, in particolare per:
      </p>
      <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-1">
        <li>Il collegamento di conti bancari tramite PSD2 Open Banking</li>
        <li>La comunicazione con i clienti via e-mail dopo l'approvazione dello studio</li>
        <li>Il trattamento di documenti contabili e dati finanziari</li>
      </ul>
      <p className="text-muted-foreground mb-4">
        (4) Il Cliente non può utilizzare la piattaforma per scopi illeciti né concedere a terzi l'accesso al proprio account.
      </p>

      {/* Articolo 5. Responsabilità */}
      <h2 className="text-xl font-semibold mt-8 mb-4">Articolo 5. Responsabilità</h2>
      <p className="text-muted-foreground mb-4">
        (1) Il Fornitore risponde illimitatamente dei danni derivanti dalla lesione della vita, dell'integrità fisica o della salute dovuti a una violazione dolosa o colposa degli obblighi da parte del Fornitore, nonché dei danni causati con dolo o colpa grave.
      </p>
      <p className="text-muted-foreground mb-4">
        (2) In caso di colpa lieve, il Fornitore risponde solo in caso di violazione di obblighi contrattuali essenziali (obblighi cardinali). In tal caso la responsabilità è limitata al danno prevedibile tipico del contratto.
      </p>
      <p className="text-muted-foreground mb-4">
        (3) Il Fornitore non risponde della disponibilità, completezza o correttezza dei dati bancari acquisiti tramite PSD2 Open Banking. La messa a disposizione di tali dati è di competenza della rispettiva banca e del prestatore di servizi PSD2 (Enable Banking Oy). Malfunzionamenti tecnici o limitazioni da parte delle banche o del prestatore di servizi PSD2 non danno luogo ad alcuna pretesa risarcitoria nei confronti del Fornitore.
      </p>
      <p className="text-muted-foreground mb-4">
        (4) Il Fornitore non risponde della correttezza delle proposte di registrazione contabile, delle categorizzazioni o delle analisi generate dall'intelligenza artificiale. Esse servono esclusivamente come strumento di lavoro e devono essere verificate e approvate dal Cliente o dal suo consulente fiscale.
      </p>
      <p className="text-muted-foreground mb-4">
        (5) È esclusa, nei limiti consentiti dalla legge, la responsabilità per danni indiretti, danni consequenziali e mancato guadagno.
      </p>

      {/* Articolo 6. Protezione dei dati */}
      <h2 className="text-xl font-semibold mt-8 mb-4">Articolo 6. Protezione dei dati</h2>
      <p className="text-muted-foreground mb-4">
        (1) Il Fornitore tratta i dati personali in conformità alle disposizioni del GDPR e delle leggi nazionali applicabili in materia di protezione dei dati. I dettagli sono riportati nell'<Link href="/datenschutz" className="text-teal-600 hover:underline">informativa sulla privacy</Link>.
      </p>
      <p className="text-muted-foreground mb-4">
        (2) Qualora il Fornitore tratti dati personali per conto del Cliente, sarà stipulato un accordo sul trattamento dei dati ai sensi dell'art. 28 GDPR (Data Processing Agreement, DPA).
      </p>
      <p className="text-muted-foreground mb-4">
        (3) Il Cliente rimane proprietario dei propri dati e può esportarli in qualsiasi momento in un formato di uso comune.
      </p>

      {/* Articolo 7. Disponibilità */}
      <h2 className="text-xl font-semibold mt-8 mb-4">Articolo 7. Disponibilità</h2>
      <p className="text-muted-foreground mb-4">
        (1) Il Fornitore presta i propri servizi secondo il principio del massimo impegno (best effort). Non viene fornita alcuna garanzia di disponibilità ininterrotta della piattaforma.
      </p>
      <p className="text-muted-foreground mb-4">
        (2) Gli interventi di manutenzione programmati saranno comunicati al Cliente con un congruo preavviso e, ove possibile, eseguiti al di fuori del normale orario lavorativo.
      </p>
      <p className="text-muted-foreground mb-4">
        (3) Il Fornitore non risponde delle interruzioni causate da forza maggiore, malfunzionamenti presso fornitori terzi (in particolare banche o prestatori di servizi PSD2) o circostanze al di fuori della propria sfera di controllo.
      </p>

      {/* Articolo 8. Recesso */}
      <h2 className="text-xl font-semibold mt-8 mb-4">Articolo 8. Recesso</h2>
      <p className="text-muted-foreground mb-4">
        (1) Ciascuna delle parti può recedere dal contratto in qualsiasi momento con un preavviso di 30 giorni con effetto dalla fine di un mese di calendario.
      </p>
      <p className="text-muted-foreground mb-4">
        (2) Resta impregiudicato il diritto di recesso straordinario per giusta causa. Sussiste giusta causa in particolare qualora il Cliente violi obblighi essenziali derivanti dalle presenti Condizioni generali.
      </p>
      <p className="text-muted-foreground mb-4">
        (3) Alla cessazione del contratto, i dati del Cliente saranno cancellati dopo un periodo transitorio di 90 giorni, salvo che vi ostino obblighi di conservazione previsti dalla legge. Durante tale periodo il Cliente può esportare i propri dati.
      </p>

      {/* Articolo 9. Modifiche delle Condizioni generali */}
      <h2 className="text-xl font-semibold mt-8 mb-4">Articolo 9. Modifiche delle Condizioni generali</h2>
      <p className="text-muted-foreground mb-4">
        (1) Il Fornitore si riserva il diritto di modificare o integrare le presenti Condizioni generali con effetto per il futuro, nella misura in cui ciò sia oggettivamente giustificato e non svantaggi il Cliente in modo irragionevole.
      </p>
      <p className="text-muted-foreground mb-4">
        (2) Il Fornitore informerà il Cliente delle modifiche via e-mail almeno 30 giorni prima della loro entrata in vigore. Se il Cliente non si oppone entro 30 giorni dal ricevimento della comunicazione di modifica, le Condizioni generali modificate si intendono accettate.
      </p>
      <p className="text-muted-foreground mb-4">
        (3) In caso di opposizione, il Cliente ha il diritto di recedere dal contratto con effetto dalla data di entrata in vigore della modifica.
      </p>

      {/* Articolo 10. Disposizioni finali */}
      <h2 className="text-xl font-semibold mt-8 mb-4">Articolo 10. Disposizioni finali</h2>
      <p className="text-muted-foreground mb-4">
        (1) Ai Clienti con sede in Germania o in un altro Stato membro dell'UE (ad eccezione dell'Italia) si applica il diritto della Repubblica federale di Germania, con esclusione della Convenzione delle Nazioni Unite sui contratti di compravendita internazionale di merci (CISG). Ai Clienti con sede in Italia si applica il diritto italiano. La scelta della legge applicabile è effettuata ai sensi dell'art. 3 del Regolamento (CE) n. 593/2008 (Roma I).
      </p>
      <p className="text-muted-foreground mb-4">
        (2) Il foro esclusivamente competente per tutte le controversie derivanti dal presente contratto o ad esso connesse è Karlsruhe (Germania), nei limiti consentiti dalla legge.
      </p>
      <p className="text-muted-foreground mb-4">
        (3) Qualora singole disposizioni delle presenti Condizioni generali siano o divengano invalide in tutto o in parte, ciò non pregiudica la validità delle restanti disposizioni. In luogo della disposizione invalida si applica una disciplina che si avvicini il più possibile allo scopo economico della disposizione invalida (clausola di salvaguardia).
      </p>
      <p className="text-muted-foreground mb-4">
        (4) Non esistono accordi accessori verbali. Le modifiche e le integrazioni del presente contratto richiedono la forma scritta. Ciò vale anche per la rinuncia al requisito della forma scritta.
      </p>

      <p className="text-muted-foreground mb-4 mt-8">
        <em>Aggiornamento: dicembre 2026</em>
      </p>
    </div>
  );
}
