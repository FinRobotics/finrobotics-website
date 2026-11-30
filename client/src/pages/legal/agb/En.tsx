import { Link } from "wouter";

export default function AGBEn() {
  return (
    <div className="prose prose-slate max-w-none">

      {/* § 1 Scope */}
      <h2 className="text-xl font-semibold mt-8 mb-4">§ 1 Scope</h2>
      <p className="text-muted-foreground mb-4">
        (1) These terms of use (hereinafter "Terms and Conditions") apply to all contracts between FinRobotics, represented by Prof. Dr. Paul Pronobis, c/o Free University of Bozen-Bolzano, Universitätsplatz 1, 39100 Bozen-Bolzano, South Tyrol, Italy (hereinafter "Provider"), and the respective tax advisory firm, business or self-employed person (hereinafter "Customer") concerning the use of the FinRobotics platform and its AI agents.
      </p>
      <p className="text-muted-foreground mb-4">
        (2) These Terms and Conditions are addressed exclusively to entrepreneurs within the meaning of § 14 BGB (German Civil Code) or Art. 2082 Codice Civile (Italian Civil Code), in particular tax advisory firms, businesses and self-employed persons. FinRobotics does not offer services to consumers.
      </p>
      <p className="text-muted-foreground mb-4">
        (3) Deviating, conflicting or supplementary terms and conditions of the Customer shall not become part of the contract unless the Provider expressly agrees to their validity in writing.
      </p>

      {/* § 2 Description of services */}
      <h2 className="text-xl font-semibold mt-8 mb-4">§ 2 Description of services</h2>
      <p className="text-muted-foreground mb-4">
        (1) The Provider makes AI-powered agents available to the Customer as Software-as-a-Service (SaaS). The agents support the Customer in the following tasks:
      </p>
      <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-1">
        <li>Automated bank data synchronisation via PSD2 Open Banking</li>
        <li>Categorisation and matching of bank transactions</li>
        <li>Automated client communication (WhatsApp, email)</li>
        <li>Processing and matching of receipts</li>
        <li>Preparation of preliminary bookkeeping documents</li>
      </ul>
      <p className="text-muted-foreground mb-4">
        (2) The platform serves exclusively to support bookkeeping and does not replace tax, legal or business advice. AI-generated booking suggestions, categorisations and analyses do not constitute tax advice and must be reviewed by the Customer or the Customer's tax adviser on their own responsibility. Responsibility for the correct tax treatment remains with the Customer.
      </p>
      <p className="text-muted-foreground mb-4">
        (3) The exact scope of functions depends on the plan selected in each case and the current description of services on the Provider's website.
      </p>

      {/* § 3 Conclusion of contract */}
      <h2 className="text-xl font-semibold mt-8 mb-4">§ 3 Conclusion of contract</h2>
      <p className="text-muted-foreground mb-4">
        (1) The contract is concluded between the Provider and the Customer (B2B). The Customer warrants that they are entitled to conclude the contract and, where acting on behalf of a business or firm, are authorised to represent it.
      </p>
      <p className="text-muted-foreground mb-4">
        (2) The presentation of the services on the website does not constitute a legally binding offer, but an invitation to submit an offer (invitatio ad offerendum).
      </p>
      <p className="text-muted-foreground mb-4">
        (3) By registering on the platform, the Customer submits a binding offer to conclude a contract of use. The contract is concluded when the Provider confirms the registration.
      </p>

      {/* § 4 Obligations of the Customer */}
      <h2 className="text-xl font-semibold mt-8 mb-4">§ 4 Obligations of the Customer</h2>
      <p className="text-muted-foreground mb-4">
        (1) The Customer is obliged to provide complete and accurate information when registering for and using the platform and to keep this information up to date.
      </p>
      <p className="text-muted-foreground mb-4">
        (2) The Customer must keep their login credentials secret and protect them against access by unauthorised third parties. If misuse of the login credentials is suspected, the Provider must be informed without undue delay.
      </p>
      <p className="text-muted-foreground mb-4">
        (3) The Customer is obliged to inform their clients about the use of the FinRobotics platform and the associated data processing and to obtain the necessary consents, in particular for:
      </p>
      <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-1">
        <li>Linking bank accounts via PSD2 Open Banking</li>
        <li>Automated communication via WhatsApp or email</li>
        <li>Processing of receipts and financial data</li>
      </ul>
      <p className="text-muted-foreground mb-4">
        (4) The Customer may not use the platform for unlawful purposes or grant third parties access to their account.
      </p>

      {/* § 5 Liability */}
      <h2 className="text-xl font-semibold mt-8 mb-4">§ 5 Liability</h2>
      <p className="text-muted-foreground mb-4">
        (1) The Provider shall be liable without limitation for damage resulting from injury to life, body or health based on an intentional or negligent breach of duty by the Provider, and for damage caused by intent or gross negligence.
      </p>
      <p className="text-muted-foreground mb-4">
        (2) In the event of slight negligence, the Provider shall only be liable for breach of material contractual obligations (cardinal obligations). In this case, liability is limited to the foreseeable damage typical of the contract.
      </p>
      <p className="text-muted-foreground mb-4">
        (3) The Provider shall not be liable for the availability, completeness or accuracy of the bank data retrieved via PSD2 Open Banking. The provision of this data is the responsibility of the respective bank and the PSD2 service provider (Enable Banking Oy). Technical faults or restrictions on the part of the banks or the PSD2 service provider shall not give rise to any liability claim against the Provider.
      </p>
      <p className="text-muted-foreground mb-4">
        (4) The Provider shall not be liable for the accuracy of AI-generated booking suggestions, categorisations or analyses. These serve exclusively as a working aid and must be reviewed and approved by the Customer or the Customer's tax adviser.
      </p>
      <p className="text-muted-foreground mb-4">
        (5) Liability for indirect damage, consequential damage and loss of profit is excluded to the extent permitted by law.
      </p>

      {/* § 6 Data protection */}
      <h2 className="text-xl font-semibold mt-8 mb-4">§ 6 Data protection</h2>
      <p className="text-muted-foreground mb-4">
        (1) The Provider processes personal data in accordance with the provisions of the GDPR and the applicable national data protection laws. Details can be found in the <Link href="/datenschutz" className="text-teal-600 hover:underline">privacy policy</Link>.
      </p>
      <p className="text-muted-foreground mb-4">
        (2) Where the Provider processes personal data on behalf of the Customer, a data processing agreement (DPA) pursuant to Art. 28 GDPR shall be concluded.
      </p>
      <p className="text-muted-foreground mb-4">
        (3) The Customer remains the owner of their data and may export it at any time in a common format.
      </p>

      {/* § 7 Availability */}
      <h2 className="text-xl font-semibold mt-8 mb-4">§ 7 Availability</h2>
      <p className="text-muted-foreground mb-4">
        (1) The Provider performs its services on a best-efforts basis. No guarantee is given for uninterrupted availability of the platform.
      </p>
      <p className="text-muted-foreground mb-4">
        (2) Planned maintenance work will be announced to the Customer with reasonable advance notice and, where possible, carried out outside normal business hours.
      </p>
      <p className="text-muted-foreground mb-4">
        (3) The Provider shall not be liable for outages caused by force majeure, faults at third-party providers (in particular banks or PSD2 service providers) or circumstances beyond its control.
      </p>

      {/* § 8 Termination */}
      <h2 className="text-xl font-semibold mt-8 mb-4">§ 8 Termination</h2>
      <p className="text-muted-foreground mb-4">
        (1) The contract may be terminated by either party at any time with 30 days' notice to the end of a calendar month.
      </p>
      <p className="text-muted-foreground mb-4">
        (2) The right to extraordinary termination for good cause remains unaffected. Good cause exists in particular if the Customer breaches material obligations under these Terms and Conditions.
      </p>
      <p className="text-muted-foreground mb-4">
        (3) After termination of the contract, the Customer's data will be deleted after a transition period of 90 days, unless statutory retention obligations prevent this. The Customer may export their data during this period.
      </p>

      {/* § 9 Amendments to the Terms and Conditions */}
      <h2 className="text-xl font-semibold mt-8 mb-4">§ 9 Amendments to the Terms and Conditions</h2>
      <p className="text-muted-foreground mb-4">
        (1) The Provider reserves the right to amend or supplement these Terms and Conditions with effect for the future, insofar as this is objectively justified and does not unreasonably disadvantage the Customer.
      </p>
      <p className="text-muted-foreground mb-4">
        (2) The Provider will inform the Customer of amendments by email at least 30 days before they take effect. If the Customer does not object within 30 days of receipt of the notice of amendment, the amended Terms and Conditions shall be deemed accepted.
      </p>
      <p className="text-muted-foreground mb-4">
        (3) In the event of an objection, the Customer has the right to terminate the contract with effect from the date on which the amendment takes effect.
      </p>

      {/* § 10 Final provisions */}
      <h2 className="text-xl font-semibold mt-8 mb-4">§ 10 Final provisions</h2>
      <p className="text-muted-foreground mb-4">
        (1) For Customers with their registered office in Germany or another EU Member State (except Italy), the law of the Federal Republic of Germany shall apply, excluding the UN Convention on Contracts for the International Sale of Goods (CISG). For Customers with their registered office in Italy, Italian law shall apply. The choice of law is made pursuant to Art. 3 of Regulation (EC) No 593/2008 (Rome I).
      </p>
      <p className="text-muted-foreground mb-4">
        (2) The exclusive place of jurisdiction for all disputes arising out of or in connection with this contract is Bozen-Bolzano (Italy), to the extent permitted by law. For Customers with their registered office in Germany, Karlsruhe may also be agreed as the place of jurisdiction.
      </p>
      <p className="text-muted-foreground mb-4">
        (3) Should individual provisions of these Terms and Conditions be or become invalid in whole or in part, this shall not affect the validity of the remaining provisions. The invalid provision shall be replaced by a provision that comes closest to the economic purpose of the invalid provision (severability clause).
      </p>
      <p className="text-muted-foreground mb-4">
        (4) There are no oral collateral agreements. Amendments and supplements to this contract must be made in writing. This also applies to any waiver of the written form requirement.
      </p>

      <p className="text-muted-foreground mb-4 mt-8">
        <em>Last updated: March 2026</em>
      </p>
    </div>
  );
}
