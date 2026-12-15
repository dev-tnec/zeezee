// Privacy Policy for ZeeZee. Follows the privacy-policy skill structure:
// data categories, collection methods, purposes and legal bases, sharing,
// international transfers, retention, rights, security, cookies, children,
// and contact. Jurisdictions: Indonesia (UU PDP No. 27/2022) with GDPR/CCPA
// references for international users.
import Link from "next/link";
import { LegalLayout, LegalSection } from "@/components/legal";
import { BRAND_NAME, BRAND_DOMAIN, SUPPORT_EMAIL } from "@/lib/brand";

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      description={`How ${BRAND_NAME} collects, uses, shares, and protects personal data across its omnichannel CRM and automation platform.`}
      path="/privacy"
    >
      <p>
        This Privacy Policy explains how {BRAND_NAME} (&quot;we&quot;, &quot;us&quot;)
        handles personal data in connection with the {BRAND_NAME} omnichannel CRM and
        automation platform available at {BRAND_DOMAIN} (the &quot;Service&quot;). It applies
        to our website, the Service, and our communications with you. It does not apply
        to the privacy practices of third-party channels such as WhatsApp, Instagram,
        Telegram, Messenger, or Google, which have their own policies.
      </p>
      <p>
        In this policy, &quot;personal data&quot; means information about an identified or
        identifiable individual, and &quot;processing&quot; means any operation performed on
        personal data. For the personal data of our customers and website visitors, we act
        as the data controller. For personal data our customers upload or process through
        the Service (for example their own contact lists and conversations), the customer
        is the controller and we process that data as a processor on the customer&apos;s
        instructions, as described in Section 6.
      </p>

      <LegalSection heading="1. Data we collect">
        <p><strong>Account data.</strong> When you register: your name, email address, password (stored in hashed form), workspace and organization name, role, profile photo if you add one, and plan selection.</p>
        <p><strong>Billing data.</strong> Your plan, billing period, invoices, and tax identifiers. Card details are collected and processed directly by our payment processor; we receive only the last four digits, card brand, and billing status. We do not store full card numbers.</p>
        <p><strong>Connected channel data.</strong> If you connect WhatsApp, Instagram, Telegram, Messenger, or a website widget: channel identifiers, phone numbers linked by QR, Meta Business account and app identifiers, access tokens, and connection status. QR-linked sessions are stored in encrypted form so the Service can reconnect on your behalf.</p>
        <p><strong>Content and communications processed for you.</strong> Messages, templates, chatbot flows, tags, notes, forms, campaigns, contact lists you upload, and metadata such as delivery and read status. This data belongs to the customer that uploads it; we process it to operate the Service.</p>
        <p><strong>Usage data.</strong> Features used, pages and screens viewed, campaign and chatbot performance, error logs, and actions taken in the workspace.</p>
        <p><strong>Device and technical data.</strong> IP address, browser type and version, operating system, device type, language, time zone, and approximate location derived from IP.</p>
        <p><strong>Support and communications.</strong> Messages you send to support, survey responses, and records of our correspondence.</p>
        <p>
          We do not intentionally collect special categories of data (such as health,
          biometric, or religious data) and ask that you do not include them in contact
          lists, notes, or templates. If your use of the Service necessarily involves such
          data, you are responsible for ensuring a lawful basis and any required explicit
          consent.
        </p>
      </LegalSection>

      <LegalSection heading="2. How we collect data">
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>Directly from you</strong> when you create an account, choose a plan, connect a channel, import contacts, contact support, or fill in a form on our website.</li>
          <li><strong>Automatically</strong> through the Service and our website, including server logs, cookies, and similar technologies (see Section 11).</li>
          <li><strong>From third parties</strong> when you connect a channel (for example Meta sending us message events and account information), when a payment processor confirms a payment, or when a customer invites you to their workspace as a team member.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="3. Why we use data, and our legal bases">
        <p>We use personal data to:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>Provide the Service</strong>: create and secure accounts, connect channels, deliver messages and campaigns, run chatbots and AI features, display analytics, and provide support. Legal basis: performance of our contract with you.</li>
          <li><strong>Bill and collect payment</strong>, issue invoices, and handle refunds and chargebacks. Legal basis: contract and legal obligation.</li>
          <li><strong>Keep the Service secure</strong>: detect abuse, spam, fraud, and attacks; enforce plan limits; maintain audit logs. Legal basis: our legitimate interest in protecting the Service and its users, and legal obligations where applicable.</li>
          <li><strong>Improve the Service</strong>: analyze aggregated usage to fix problems and prioritize features. Legal basis: legitimate interest, using aggregated or de-identified data where possible.</li>
          <li><strong>Communicate with you</strong>: service notices, renewal reminders, security alerts, and (with your consent or where permitted) product updates. Legal basis: contract, consent, or legitimate interest. You can opt out of marketing at any time without affecting service messages.</li>
          <li><strong>Comply with law</strong>: respond to lawful requests, keep tax records, and meet regulatory duties. Legal basis: legal obligation.</li>
        </ul>
        <p>
          Under the EU/UK GDPR we rely on the bases stated above. Under Indonesia&apos;s
          Law No. 27 of 2022 on Personal Data Protection, we rely on the corresponding
          bases of contract performance, consent, legitimate interest, and legal
          obligation. Where we rely on consent, you may withdraw it at any time; withdrawal
          does not affect processing already carried out.
        </p>
      </LegalSection>

      <LegalSection heading="4. AI features">
        <p>
          When you use AI replies, AI flow generation, AI translations, or AI call agents,
          the content needed to generate the output (for example the incoming message,
          your instructions, and relevant knowledge you configured) is processed by the AI
          models that power the feature. Output is generated automatically and may be
          inaccurate; you are responsible for reviewing it before it reaches your
          customers. We do not use your Customer Data to train general-purpose AI models
          for use by other customers. Model providers are bound by contractual
          confidentiality and data protection terms and act as our processors.
        </p>
      </LegalSection>

      <LegalSection heading="5. How we share data">
        <p>
          <strong>We do not sell personal data</strong>, and we do not share it for
          cross-context behavioral advertising. We share data only as follows:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>Channel providers</strong>: Meta (WhatsApp Business Platform, Instagram, Messenger) and Telegram receive the messages and identifiers necessary to deliver your communications, under their own terms.</li>
          <li><strong>Infrastructure and service providers</strong>: our cloud hosting provider (Render) stores and serves the Service; email delivery, error monitoring, and analytics providers process data on our behalf under data processing agreements.</li>
          <li><strong>Payment processor</strong>: receives billing details to charge your subscription and handle refunds.</li>
          <li><strong>Integrations you enable</strong>: when you connect Google services, SMTP, MySQL, or external APIs, data flows to those services on your instruction.</li>
          <li><strong>Legal and safety</strong>: we may disclose data if required by law, court order, or a lawful request from a competent authority, or where necessary to investigate fraud, abuse, or security incidents, or to protect rights and safety. Where permitted, we will notify you of such requests.</li>
          <li><strong>Business transfers</strong>: if we merge, are acquired, or sell assets, data may transfer to the successor, which remains bound by this policy.</li>
          <li><strong>With your consent</strong>: for any other purpose we tell you about and you agree to.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="6. Customer data we process on your behalf">
        <p>
          When you use the Service to message your own contacts, you are the controller of
          that data and we are the processor. We process it only to provide the Service,
          follow your documented instructions, and meet legal obligations. We do not use
          it for our own marketing. You are responsible for having a lawful basis to
          message your contacts, for honoring their rights, and for the accuracy of the
          lists you upload. If you need a data processing agreement, contact us at
          {" "}{SUPPORT_EMAIL} and we will provide one.
        </p>
      </LegalSection>

      <LegalSection heading="7. International data transfers">
        <p>
          Our infrastructure and some service providers are located outside Indonesia,
          including in Singapore and the United States. Where personal data is transferred
          across borders, we rely on appropriate safeguards: contractual data protection
          clauses with processors, adequacy mechanisms where available, and the
          requirements of Indonesia&apos;s UU PDP and, for EU/UK users, the GDPR transfer
          rules (standard contractual clauses). You can request more information about the
          safeguards we use by contacting us.
        </p>
      </LegalSection>

      <LegalSection heading="8. How long we keep data">
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>Account data</strong>: while your account is active, then up to 30 days after a deletion request so it can be restored if the request was accidental, after which it is deleted.</li>
          <li><strong>Customer content</strong> (messages, contacts, flows, campaigns): while your account is active. When you delete content, it is removed from active systems immediately and from backups within 30 days.</li>
          <li><strong>Usage and security logs</strong>: up to 12 months, then deleted or aggregated.</li>
          <li><strong>Billing and tax records</strong>: kept for the period required by Indonesian tax law (currently 10 years), even after account closure.</li>
          <li><strong>Support correspondence</strong>: up to 3 years after the last interaction.</li>
        </ul>
        <p>
          We may keep data longer where necessary to comply with law, resolve disputes,
          or prevent abuse, and we keep it only as long as needed for those purposes.
        </p>
      </LegalSection>

      <LegalSection heading="9. Your rights">
        <p>Subject to applicable law, you have the right to:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>Access</strong> the personal data we hold about you and obtain a copy;</li>
          <li><strong>Correct</strong> inaccurate or incomplete data;</li>
          <li><strong>Delete</strong> your data (&quot;right to be forgotten&quot;), subject to legal retention duties;</li>
          <li><strong>Restrict or object</strong> to certain processing, including direct marketing;</li>
          <li><strong>Port</strong> your data in a structured, machine-readable format;</li>
          <li><strong>Withdraw consent</strong> where processing is based on consent;</li>
          <li><strong>Complain</strong> to a supervisory authority — in Indonesia, the data protection authority established under UU PDP; in the EU/UK, your local supervisory authority.</li>
        </ul>
        <p>
          To exercise any right, email {SUPPORT_EMAIL} from the address associated with
          your account. We respond within 30 days (or sooner where law requires) and may
          ask for information to verify your identity. We will not discriminate against
          you for exercising these rights. If you are in California, you also have the
          rights to know, delete, correct, and opt out of sale or sharing; we do not sell
          or share personal data as those terms are defined by the CCPA/CPRA. Authorized
          agents may submit requests on your behalf with proof of authorization.
        </p>
      </LegalSection>

      <LegalSection heading="10. Security">
        <p>
          We protect data with encryption in transit (TLS) and at rest for stored
          credentials and sessions, hashed passwords, role-based access controls, audit
          logging, and regular dependency and configuration reviews. Access to production
          data is limited to personnel who need it to operate or support the Service.
        </p>
        <p>
          No system is completely secure. If a personal data breach affects your data, we
          will notify you and the competent authority without undue delay and within the
          deadlines required by applicable law (for example 3 days under the GDPR and 72
          hours under UU PDP where those apply), describing the nature of the incident and
          the measures taken.
        </p>
      </LegalSection>

      <LegalSection heading="11. Cookies and similar technologies">
        <p>
          We use strictly necessary cookies and local storage to keep you signed in,
          remember preferences, and protect against cross-site request forgery. We may use
          privacy-respecting analytics to understand aggregate usage. We do not use
          advertising cookies or sell data to ad networks. You can block or delete cookies
          in your browser settings; blocking strictly necessary cookies will prevent
          sign-in from working. Where consent is required for non-essential cookies, we ask
          for it before setting them.
        </p>
      </LegalSection>

      <LegalSection heading="12. Children">
        <p>
          The Service is a business tool intended for users 18 and older. We do not
          knowingly collect personal data from children under 13 (or under the age of
          digital consent in your country, up to 17 where applicable). If you believe a
          child has provided us personal data, contact {SUPPORT_EMAIL} and we will delete
          it.
        </p>
      </LegalSection>

      <LegalSection heading="13. Changes to this policy">
        <p>
          We may update this Privacy Policy to reflect changes in our practices or the law.
          Material changes are announced by email and in the product at least 14 days
          before they take effect. The &quot;last updated&quot; date at the top shows when
          the current version became effective.
        </p>
      </LegalSection>

      <LegalSection heading="14. Contact us">
        <p>
          Privacy questions and requests:{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-green-700 underline-offset-2 hover:underline">{SUPPORT_EMAIL}</a>.
          See also our <Link href="/terms" className="text-green-700 underline-offset-2 hover:underline">Terms of Service</Link> and{" "}
          <Link href="/refunds" className="text-green-700 underline-offset-2 hover:underline">Refund Policy</Link>.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
