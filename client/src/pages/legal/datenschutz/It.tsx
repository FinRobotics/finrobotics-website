export default function DatenschutzIt() {
  return (
    <div className="prose prose-slate max-w-none">

      {/* 1. Titolare del trattamento */}
      <h2 className="text-xl font-semibold mt-8 mb-4">1. Titolare del trattamento</h2>
      <p className="text-muted-foreground mb-4">
        Il titolare del trattamento ai sensi del Regolamento (UE) 2016/679 (GDPR) e del D.Lgs. 196/2003 (Codice in materia di protezione dei dati personali), nonché di altre disposizioni in materia di protezione dei dati, è:
      </p>
      <p className="text-muted-foreground mb-4">
        FinRobotics GmbH<br />
        Pforzheimer Str. 112<br />
        76275 Ettlingen<br />
        Germania<br />
        E-mail: kontakt@finrobotics.de
      </p>

      {/* 2. Referente per la protezione dei dati */}
      <h2 className="text-xl font-semibold mt-8 mb-4">2. Referente per la protezione dei dati</h2>
      <p className="text-muted-foreground mb-4">
        Per domande relative alla protezione dei dati, si prega di rivolgersi a:<br />
        Prof. Dr. Paul Pronobis<br />
        E-mail: kontakt@finrobotics.de
      </p>

      {/* 3. Informazioni generali sul trattamento dei dati */}
      <h2 className="text-xl font-semibold mt-8 mb-4">3. Informazioni generali sul trattamento dei dati</h2>
      <p className="text-muted-foreground mb-4">
        FinRobotics offre agenti basati sull'intelligenza artificiale per studi di consulenza fiscale. Nell'ambito della fornitura dei nostri servizi, trattiamo dati personali esclusivamente nella misura necessaria a mettere a disposizione una piattaforma funzionante e a fornire i servizi concordati contrattualmente.
      </p>

      {/* 4. Basi giuridiche */}
      <h2 className="text-xl font-semibold mt-8 mb-4">4. Basi giuridiche del trattamento</h2>
      <p className="text-muted-foreground mb-4">
        Il trattamento dei dati personali avviene sulla base delle seguenti basi giuridiche:
      </p>
      <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
        <li><strong>Art. 6, par. 1, lett. a) GDPR (consenso):</strong> nella misura in cui chiediamo il consenso dell'interessato al trattamento, in particolare per il collegamento di conti bancari tramite PSD2 Open Banking.</li>
        <li><strong>Art. 6, par. 1, lett. b) GDPR (esecuzione di un contratto):</strong> per il trattamento necessario all'esecuzione di un contratto di cui l'interessato è parte o all'esecuzione di misure precontrattuali.</li>
        <li><strong>Art. 6, par. 1, lett. f) GDPR (legittimo interesse):</strong> per il trattamento necessario al perseguimento del legittimo interesse del titolare del trattamento o di terzi, ad es. per garantire la sicurezza informatica e il funzionamento senza errori della piattaforma.</li>
      </ul>

      {/* 5. Dati raccolti */}
      <h2 className="text-xl font-semibold mt-8 mb-4">5. Tipologie di dati trattati</h2>

      <h3 className="text-lg font-semibold mt-6 mb-3">5.1 Dati di utilizzo del sito web</h3>
      <p className="text-muted-foreground mb-4">
        Durante la visita al nostro sito web vengono raccolti automaticamente i dati tecnici che il Suo browser trasmette al nostro server. Tra questi rientrano:
      </p>
      <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-1">
        <li>Indirizzo IP (anonimizzato)</li>
        <li>Data e ora della richiesta</li>
        <li>Tipo e versione del browser</li>
        <li>Sistema operativo utilizzato</li>
        <li>URL di provenienza (referrer)</li>
      </ul>
      <p className="text-muted-foreground mb-4">
        Tali dati sono trattati esclusivamente per garantire il corretto funzionamento del sito web e per migliorare la nostra offerta. Tali dati non vengono combinati con altre fonti di dati.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">5.2 Dati bancari tramite PSD2 Open Banking</h3>
      <p className="text-muted-foreground mb-4">
        Nell'ambito del nostro supporto automatizzato alla contabilità, trattiamo i dati bancari dei nostri clienti esclusivamente con il loro consenso esplicito. La trasmissione dei dati avviene tramite il servizio di Open Banking conforme alla PSD2 del nostro partner tecnico Enable Banking Oy. Sono trattati i seguenti dati:
      </p>
      <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-1">
        <li>Saldi dei conti</li>
        <li>Transazioni del conto (pagamenti in entrata e in uscita)</li>
        <li>Informazioni sul conto (IBAN, titolare del conto)</li>
      </ul>
      <p className="text-muted-foreground mb-4">
        Il collegamento del conto bancario viene effettuato esclusivamente dall'utente stesso tramite un reindirizzamento sicuro al portale di online banking della propria banca. FinRobotics non ha in alcun momento accesso alle credenziali di online banking dell'utente.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">5.3 Dati di comunicazione</h3>
      <p className="text-muted-foreground mb-4">
        Nell'ambito dell'assistenza ai clienti dello studio fornita dai nostri agenti di intelligenza artificiale possono essere trattati i seguenti dati di comunicazione:
      </p>
      <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-1">
        <li>Corrispondenza e-mail</li>
        <li>Dati di contatto (nome, numero di telefono, indirizzo e-mail)</li>
      </ul>
      <p className="text-muted-foreground mb-4">
        Tali dati sono trattati esclusivamente per la fornitura dei servizi concordati contrattualmente e non sono utilizzati per finalità pubblicitarie.
      </p>

      {/* 6. Finalità del trattamento */}
      <h2 className="text-xl font-semibold mt-8 mb-4">6. Finalità del trattamento dei dati</h2>
      <p className="text-muted-foreground mb-4">
        Il trattamento dei dati personali persegue le seguenti finalità:
      </p>
      <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-1">
        <li>Supporto automatizzato alla contabilità per studi di consulenza fiscale</li>
        <li>Sincronizzazione e categorizzazione delle transazioni bancarie</li>
        <li>Comunicazione automatizzata con i clienti per conto dello studio</li>
        <li>Elaborazione e abbinamento dei documenti contabili</li>
        <li>Messa a disposizione e miglioramento della nostra piattaforma</li>
        <li>Garanzia della sicurezza informatica</li>
      </ul>

      {/* 7. Fornitori terzi */}
      <h2 className="text-xl font-semibold mt-8 mb-4">7. Destinatari e fornitori terzi</h2>

      <h3 className="text-lg font-semibold mt-6 mb-3">7.1 Enable Banking Oy</h3>
      <p className="text-muted-foreground mb-4">
        Per l'accesso ai dati bancari tramite PSD2 Open Banking utilizziamo il servizio di Enable Banking Oy, prestatore di servizi di pagamento con sede in Finlandia e soggetto alla vigilanza dell'Autorità di vigilanza finanziaria finlandese (FIN-FSA). Enable Banking opera come intermediario tecnico (AISP, Account Information Service Provider, prestatore di servizi di informazione sui conti) ed è soggetta ai rigorosi requisiti della direttiva PSD2. Il trattamento dei dati avviene all'interno dell'Unione europea.
      </p>
      <p className="text-muted-foreground mb-4">
        Ulteriori informazioni: <a href="https://enablebanking.com/privacy" target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:underline">enablebanking.com/privacy</a>
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">7.2 Vercel Inc.</h3>
      <p className="text-muted-foreground mb-4">
        Il nostro sito web è ospitato da Vercel Inc. (San Francisco, USA). La fornitura del sito e il trattamento dei dati dei visitatori che ne derivano (in particolare indirizzi IP e data e ora) avvengono negli USA. Il trasferimento dei dati negli USA avviene sulla base delle clausole contrattuali tipo dell'UE (Standard Contractual Clauses, SCC) ai sensi dell'art. 46, par. 2, lett. c) GDPR.
      </p>
      <p className="text-muted-foreground mb-4">
        Ulteriori informazioni: <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:underline">vercel.com/legal/privacy-policy</a>
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">7.3 Hetzner Online GmbH</h3>
      <p className="text-muted-foreground mb-4">
        Per l'hosting dei dati delle nostre applicazioni e dei nostri agenti di intelligenza artificiale utilizziamo server di Hetzner Online GmbH (Gunzenhausen, Germania). Il trattamento dei dati avviene esclusivamente in data center tedeschi e quindi all'interno dell'Unione europea. Hetzner è certificata ISO 27001.
      </p>
      <p className="text-muted-foreground mb-4">
        Ulteriori informazioni: <a href="https://www.hetzner.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:underline">hetzner.com/legal/privacy-policy</a>
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">7.4 Fornitore di IA (chatbot)</h3>
      <p className="text-muted-foreground mb-4">
        Sul nostro sito web è disponibile un chatbot basato su IA. Per rispondere, i Suoi messaggi in chat vengono trasmessi tramite il nostro fornitore di hosting Vercel al fornitore di IA OpenAI. Il programma del chatbot è eseguito presso Vercel a Francoforte sul Meno, in Germania. Da lì in poi Vercel e OpenAI trattano i contenuti della chat esclusivamente in centri dati nell'UE e non li conservano in modo permanente (zero data retention). In precedenza Vercel riceve la Sua richiesta nel nodo di rete più vicino, che può trovarsi fuori dall'UE se Lei accede al sito da fuori dell'UE. Vercel conserva negli USA dati tecnici di registro privi di contenuti della chat (ad esempio data e ora, modello utilizzato e quantità di testo), sulla base indicata al punto 7.2. La preghiamo di non inserire nella chat dati personali sensibili. La base giuridica è l'art. 6, par. 1, lett. f) GDPR (risposta efficiente alle richieste dei visitatori).
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">7.5 Caratteri tipografici</h3>
      <p className="text-muted-foreground mb-4">
        I caratteri tipografici utilizzati sul sito web vengono forniti dal nostro server. Non viene stabilita alcuna connessione con Google Fonts o altri fornitori di caratteri.
      </p>

      {/* 8. Periodo di conservazione */}
      <h2 className="text-xl font-semibold mt-8 mb-4">8. Periodo di conservazione</h2>
      <p className="text-muted-foreground mb-4">
        Conserviamo i dati personali solo per il tempo necessario alle rispettive finalità del trattamento:
      </p>
      <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
        <li><strong>Dati bancari:</strong> sono conservati solo per la durata del rapporto attivo tra lo studio di consulenza fiscale e il rispettivo cliente. Al termine del rapporto professionale, i dati bancari vengono cancellati entro 90 giorni, salvo che vi ostino obblighi di conservazione previsti dalla legge.</li>
        <li><strong>Dati di comunicazione:</strong> sono conservati per la durata del rapporto contrattuale e cancellati al termine del contratto, salvo che sussistano obblighi di conservazione previsti dalla legge.</li>
        <li><strong>Dati di utilizzo del sito web:</strong> sono conservati per un massimo di 30 giorni e successivamente cancellati automaticamente.</li>
      </ul>

      {/* 9. Diritti degli interessati */}
      <h2 className="text-xl font-semibold mt-8 mb-4">9. Diritti degli interessati</h2>
      <p className="text-muted-foreground mb-4">
        In qualità di interessato, Lei dispone dei seguenti diritti:
      </p>
      <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
        <li><strong>Diritto di accesso (art. 15 GDPR):</strong> ha il diritto di ottenere la conferma che sia o meno in corso un trattamento di dati personali che La riguardano e, in tal caso, di ottenere l'accesso a tali dati.</li>
        <li><strong>Diritto di rettifica (art. 16 GDPR):</strong> ha il diritto di ottenere la rettifica dei dati inesatti o l'integrazione dei dati incompleti.</li>
        <li><strong>Diritto alla cancellazione (art. 17 GDPR):</strong> ha il diritto di ottenere la cancellazione dei Suoi dati personali, qualora ne sussistano i presupposti di legge.</li>
        <li><strong>Diritto di limitazione del trattamento (art. 18 GDPR):</strong> ha il diritto di ottenere la limitazione del trattamento dei Suoi dati.</li>
        <li><strong>Diritto alla portabilità dei dati (art. 20 GDPR):</strong> ha il diritto di ricevere i Suoi dati in un formato strutturato, di uso comune e leggibile da dispositivo automatico, o di chiederne la trasmissione a un altro titolare del trattamento.</li>
        <li><strong>Diritto di opposizione (art. 21 GDPR):</strong> ha il diritto di opporsi in qualsiasi momento, per motivi connessi alla Sua situazione particolare, al trattamento dei Suoi dati.</li>
      </ul>
      <p className="text-muted-foreground mb-4">
        Per esercitare i Suoi diritti, si prega di rivolgersi a: kontakt@finrobotics.de
      </p>

      {/* 10. Revoca */}
      <h2 className="text-xl font-semibold mt-8 mb-4">10. Revoca del consenso</h2>
      <p className="text-muted-foreground mb-4">
        Qualora il trattamento dei Suoi dati personali si basi sul consenso, Lei ha il diritto di revocare tale consenso in qualsiasi momento. La revoca del consenso non pregiudica la liceità del trattamento basata sul consenso prima della revoca.
      </p>
      <p className="text-muted-foreground mb-4">
        <strong>Revoca del collegamento del conto bancario:</strong> il consenso PSD2 alla consultazione dei dati del conto può essere revocato in qualsiasi momento tramite il Suo portale di online banking. In alternativa, può contattarci via e-mail e rimuoveremo immediatamente il collegamento del conto dal nostro sistema.
      </p>

      {/* 11. SSL/TLS */}
      <h2 className="text-xl font-semibold mt-8 mb-4">11. Crittografia SSL/TLS</h2>
      <p className="text-muted-foreground mb-4">
        Per motivi di sicurezza e per proteggere la trasmissione di contenuti riservati, questo sito web utilizza la crittografia SSL o TLS. Una connessione crittografata è riconoscibile dal fatto che la barra degli indirizzi del browser passa da «http://» a «https://» e dal simbolo del lucchetto nella barra del browser. Quando la crittografia SSL o TLS è attiva, i dati che ci trasmette non possono essere letti da terzi.
      </p>

      {/* 12. Autorità di controllo */}
      <h2 className="text-xl font-semibold mt-8 mb-4">12. Autorità di controllo competente</h2>
      <p className="text-muted-foreground mb-4">
        In caso di violazioni della normativa sulla protezione dei dati, l'interessato ha il diritto di proporre reclamo all'autorità di controllo competente. Per il titolare del trattamento, l'autorità di controllo competente in Germania è il commissario per la protezione dei dati del Land in cui la nostra impresa ha la propria sede. Un elenco dei commissari e dei relativi recapiti è disponibile al seguente link:{' '}
        <a href="https://www.bfdi.bund.de/DE/Infothek/Anschriften_Links/anschriften_links-node.html" target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:underline">www.bfdi.bund.de</a>.
        Gli interessati che risiedono in Italia possono inoltre rivolgersi al Garante per la protezione dei dati personali (
        <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:underline">www.garanteprivacy.it</a>).
      </p>

      <p className="text-muted-foreground mb-4 mt-8">
        <em>Aggiornamento: dicembre 2026</em>
      </p>
    </div>
  );
}
