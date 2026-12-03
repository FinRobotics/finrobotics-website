export default function DatenschutzEn() {
  return (
    <div className="prose prose-slate max-w-none">

      {/* 1. Controller */}
      <h2 className="text-xl font-semibold mt-8 mb-4">1. Controller</h2>
      <p className="text-muted-foreground mb-4">
        The controller within the meaning of the General Data Protection Regulation (GDPR) and other national data protection laws as well as other data protection provisions is:
      </p>
      <p className="text-muted-foreground mb-4">
        FinRobotics GmbH i.G.<br />
        Pforzheimer Str. 112<br />
        76275 Ettlingen<br />
        Germany<br />
        Email: paul.pronobis@finrobotics.de
      </p>

      {/* 2. Data protection contact */}
      <h2 className="text-xl font-semibold mt-8 mb-4">2. Data protection contact</h2>
      <p className="text-muted-foreground mb-4">
        If you have any questions about data protection, please contact:<br />
        Prof. Dr. Paul Pronobis<br />
        Email: paul.pronobis@finrobotics.de
      </p>

      {/* 3. General information on data processing */}
      <h2 className="text-xl font-semibold mt-8 mb-4">3. General information on data processing</h2>
      <p className="text-muted-foreground mb-4">
        FinRobotics offers AI-powered agents for tax advisory firms. In the course of providing our services, we process personal data only to the extent necessary to provide a functional platform and to perform our contractually agreed services.
      </p>

      {/* 4. Legal bases */}
      <h2 className="text-xl font-semibold mt-8 mb-4">4. Legal bases for processing</h2>
      <p className="text-muted-foreground mb-4">
        Personal data is processed on the basis of the following legal bases:
      </p>
      <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
        <li><strong>Art. 6(1)(a) GDPR (consent):</strong> Where we obtain the data subject's consent to the processing, in particular for linking bank accounts via PSD2 Open Banking.</li>
        <li><strong>Art. 6(1)(b) GDPR (performance of a contract):</strong> For processing that is necessary for the performance of a contract with the data subject or in order to take steps prior to entering into a contract.</li>
        <li><strong>Art. 6(1)(f) GDPR (legitimate interest):</strong> For processing that is necessary for the purposes of the legitimate interests pursued by the controller or by a third party, e.g. to ensure IT security and the error-free operation of the platform.</li>
      </ul>

      {/* 5. Data we collect */}
      <h2 className="text-xl font-semibold mt-8 mb-4">5. Types of data processed</h2>

      <h3 className="text-lg font-semibold mt-6 mb-3">5.1 Website usage data</h3>
      <p className="text-muted-foreground mb-4">
        When you visit our website, technical data that your browser transmits to our server is collected automatically. This includes:
      </p>
      <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-1">
        <li>IP address (anonymised)</li>
        <li>Date and time of the request</li>
        <li>Browser type and version</li>
        <li>Operating system used</li>
        <li>Referrer URL</li>
      </ul>
      <p className="text-muted-foreground mb-4">
        This data is processed solely to ensure the trouble-free operation of the website and to improve our services. This data is not combined with other data sources.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">5.2 Bank data via PSD2 Open Banking</h3>
      <p className="text-muted-foreground mb-4">
        As part of our automated bookkeeping support, we process our customers' bank data only with their express consent. The data is transmitted via the PSD2-compliant Open Banking service of our technical partner Enable Banking Oy. The following data is processed:
      </p>
      <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-1">
        <li>Account balances</li>
        <li>Account transactions (incoming and outgoing payments)</li>
        <li>Account information (IBAN, account holder)</li>
      </ul>
      <p className="text-muted-foreground mb-4">
        The bank account is linked exclusively by the user themselves via a secure redirect to their bank's online banking portal. FinRobotics never has access to the user's online banking login credentials.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">5.3 Communication data</h3>
      <p className="text-muted-foreground mb-4">
        In the course of client support provided by our AI agents, the following communication data may be processed:
      </p>
      <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-1">
        <li>WhatsApp messages (as part of automated client communication)</li>
        <li>Email correspondence</li>
        <li>Contact details (name, telephone number, email address)</li>
      </ul>
      <p className="text-muted-foreground mb-4">
        This data is processed solely to perform the contractually agreed services and is not used for advertising purposes.
      </p>

      {/* 6. Purposes of processing */}
      <h2 className="text-xl font-semibold mt-8 mb-4">6. Purposes of data processing</h2>
      <p className="text-muted-foreground mb-4">
        Personal data is processed for the following purposes:
      </p>
      <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-1">
        <li>Automated bookkeeping support for tax advisory firms</li>
        <li>Synchronisation and categorisation of bank transactions</li>
        <li>Automated communication with clients on behalf of the firm</li>
        <li>Processing and matching of receipts</li>
        <li>Provision and improvement of our platform</li>
        <li>Ensuring IT security</li>
      </ul>

      {/* 7. Third-party providers */}
      <h2 className="text-xl font-semibold mt-8 mb-4">7. Recipients and third-party providers</h2>

      <h3 className="text-lg font-semibold mt-6 mb-3">7.1 Enable Banking Oy</h3>
      <p className="text-muted-foreground mb-4">
        To access bank data via PSD2 Open Banking, we use the service of Enable Banking Oy, a payment service provider based in Finland and regulated by the Finnish Financial Supervisory Authority (FIN-FSA). Enable Banking acts as a technical intermediary (AISP — Account Information Service Provider) and is subject to the strict requirements of the PSD2 Directive. The data is processed within the European Union.
      </p>
      <p className="text-muted-foreground mb-4">
        Further information: <a href="https://enablebanking.com/privacy" target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:underline">enablebanking.com/privacy</a>
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">7.2 Vercel Inc.</h3>
      <p className="text-muted-foreground mb-4">
        Our website is hosted by Vercel Inc. (San Francisco, USA). In doing so, Vercel processes technical access data (IP address, timestamp). Data is transferred to the USA on the basis of the EU Standard Contractual Clauses (SCC) pursuant to Art. 46(2)(c) GDPR.
      </p>
      <p className="text-muted-foreground mb-4">
        Further information: <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:underline">vercel.com/legal/privacy-policy</a>
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">7.3 Hetzner Online GmbH</h3>
      <p className="text-muted-foreground mb-4">
        To host our application data and AI agents, we use servers of Hetzner Online GmbH (Gunzenhausen, Germany). The data is processed exclusively in German data centres and therefore within the European Union. Hetzner is ISO 27001 certified.
      </p>
      <p className="text-muted-foreground mb-4">
        Further information: <a href="https://www.hetzner.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:underline">hetzner.com/legal/privacy-policy</a>
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">7.4 AI provider (chatbot)</h3>
      <p className="text-muted-foreground mb-4">
        An AI chatbot is available on our website. Your chat messages are sent to the AI provider OpenAI for processing in order to answer them. As specified by us, processing takes place regionally in the EU and without permanent storage (zero data retention). Please do not enter sensitive personal data in the chat. The legal basis is Art. 6(1)(f) GDPR (efficiently answering visitor enquiries).
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-3">7.5 Fonts</h3>
      <p className="text-muted-foreground mb-4">
        The fonts used on the website are delivered from our own server. No connection is made to Google Fonts or other font providers.
      </p>

      {/* 8. Storage period */}
      <h2 className="text-xl font-semibold mt-8 mb-4">8. Storage period</h2>
      <p className="text-muted-foreground mb-4">
        We store personal data only for as long as is necessary for the respective processing purposes:
      </p>
      <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
        <li><strong>Bank data:</strong> Stored only for the duration of the active client relationship between the tax advisory firm and the respective client. After the business relationship ends, the bank data is deleted within 90 days, unless statutory retention obligations prevent this.</li>
        <li><strong>Communication data:</strong> Stored for the duration of the contractual relationship and deleted after the contract ends, unless statutory retention obligations apply.</li>
        <li><strong>Website usage data:</strong> Stored for a maximum of 30 days and then deleted automatically.</li>
      </ul>

      {/* 9. Rights of data subjects */}
      <h2 className="text-xl font-semibold mt-8 mb-4">9. Rights of data subjects</h2>
      <p className="text-muted-foreground mb-4">
        As a data subject, you have the following rights:
      </p>
      <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
        <li><strong>Right of access (Art. 15 GDPR):</strong> You have the right to obtain confirmation as to whether or not personal data concerning you is being processed and, where that is the case, access to that data.</li>
        <li><strong>Right to rectification (Art. 16 GDPR):</strong> You have the right to request the rectification of inaccurate data or the completion of incomplete data.</li>
        <li><strong>Right to erasure (Art. 17 GDPR):</strong> You have the right to request the erasure of your personal data, provided that the statutory requirements for this are met.</li>
        <li><strong>Right to restriction of processing (Art. 18 GDPR):</strong> You have the right to request the restriction of the processing of your data.</li>
        <li><strong>Right to data portability (Art. 20 GDPR):</strong> You have the right to receive your data in a structured, commonly used and machine-readable format or to request its transmission to another controller.</li>
        <li><strong>Right to object (Art. 21 GDPR):</strong> You have the right to object at any time, on grounds relating to your particular situation, to the processing of your data.</li>
      </ul>
      <p className="text-muted-foreground mb-4">
        To exercise your rights, please contact: paul.pronobis@finrobotics.de
      </p>

      {/* 10. Withdrawal */}
      <h2 className="text-xl font-semibold mt-8 mb-4">10. Withdrawal of consent</h2>
      <p className="text-muted-foreground mb-4">
        Where the processing of your personal data is based on consent, you have the right to withdraw this consent at any time. The withdrawal of consent does not affect the lawfulness of processing based on consent before its withdrawal.
      </p>
      <p className="text-muted-foreground mb-4">
        <strong>Withdrawal of the bank account link:</strong> The PSD2 consent to retrieve account data can be withdrawn at any time via your online banking portal. Alternatively, you can contact us by email, and we will remove the account connection from our system without delay.
      </p>

      {/* 11. SSL/TLS */}
      <h2 className="text-xl font-semibold mt-8 mb-4">11. SSL/TLS encryption</h2>
      <p className="text-muted-foreground mb-4">
        For security reasons and to protect the transmission of confidential content, this website uses SSL or TLS encryption. You can recognise an encrypted connection by the fact that the browser's address bar changes from "http://" to "https://" and by the padlock symbol in your browser bar. When SSL or TLS encryption is activated, the data you transmit to us cannot be read by third parties.
      </p>

      {/* 12. Supervisory authority */}
      <h2 className="text-xl font-semibold mt-8 mb-4">12. Competent supervisory authority</h2>
      <p className="text-muted-foreground mb-4">
        In the event of breaches of data protection law, the data subject has the right to lodge a complaint with the competent supervisory authority.
      </p>
      <p className="text-muted-foreground mb-4">
        <strong>National supervisory authority (Italy):</strong><br />
        Garante per la protezione dei dati personali<br />
        Piazza Venezia 11<br />
        00187 Rome, Italy<br />
        Telephone: +39 06 696771<br />
        Email: protocollo@gpdp.it<br />
        Website: <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:underline">www.garanteprivacy.it</a>
      </p>
      <p className="text-muted-foreground mb-4">
        <strong>Point of contact in South Tyrol:</strong><br />
        For citizens in South Tyrol, the South Tyrol Consumer Centre (Verbraucherzentrale Südtirol) is available as a point of contact:<br />
        Verbraucherzentrale Südtirol (VZS)<br />
        Zwölfmalgreiner Straße 2<br />
        39100 Bozen-Bolzano, South Tyrol<br />
        Website: <a href="https://www.consumer.bz.it" target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:underline">www.consumer.bz.it</a>
      </p>

      <p className="text-muted-foreground mb-4 mt-8">
        <em>Last updated: December 2026</em>
      </p>
    </div>
  );
}
