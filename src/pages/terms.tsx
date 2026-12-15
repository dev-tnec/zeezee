// Terms of Service for ZeeZee, adapted for a subscription SaaS with messaging
// channel integrations and AI features. Governing law: Republic of Indonesia.
// Draft for publication; attorney should confirm liability cap, forum, and
// retention wording before reliance.
import Link from "next/link";
import { LegalLayout, LegalSection } from "@/components/legal";
import { BRAND_NAME, BRAND_DOMAIN, SUPPORT_EMAIL } from "@/lib/brand";

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms of Service"
      description={`The terms that govern your use of ${BRAND_NAME}, the omnichannel CRM and automation platform, including subscription billing, acceptable use, and AI feature disclosures.`}
      path="/terms"
    >
      <p>
        These Terms of Service (&quot;Terms&quot;) are a legal agreement between you and
        {" "}{BRAND_NAME} (&quot;{BRAND_NAME}&quot;, &quot;we&quot;, &quot;us&quot;), the operator of the
        omnichannel CRM and automation platform at {BRAND_DOMAIN} (the &quot;Service&quot;).
        By registering an account, subscribing to a plan, or otherwise using the Service,
        you accept these Terms on behalf of yourself or the organization you represent,
        and you confirm you have the authority to do so.
      </p>
      <p>
        If you do not agree with these Terms, you must not use the Service. If you are
        using the Service on behalf of a company or other legal entity, &quot;you&quot; refers
        to that entity, and you represent that you are authorized to bind it.
      </p>

      <LegalSection heading="1. About the Service">
        <p>
          {BRAND_NAME} is a cloud-based omnichannel CRM and automation platform. It lets
          you connect WhatsApp (through QR-linked numbers or the official Meta WhatsApp
          Business Platform), Instagram, Telegram, Messenger, and a website chat widget;
          build chatbots and automation flows without code; send marketing campaigns
          using approved message templates; manage conversations in a shared team inbox;
          and use AI features such as AI-generated replies, AI flow building, and AI
          WhatsApp call agents.
        </p>
        <p>
          The Service also includes optional integrations (for example Google Sheets,
          Calendar, Drive, and Docs, SMTP email, MySQL, and external APIs), REST and
          webhook access, WhatsApp forms, and a WhatsApp Warmer tool for QR-linked
          numbers. Feature availability depends on the plan you select.
        </p>
      </LegalSection>

      <LegalSection heading="2. Eligibility and accounts">
        <p>
          You must be at least 18 years old and capable of entering a legally binding
          contract. You may not create an account if we have previously suspended or
          terminated your access for a material breach of these Terms.
        </p>
        <p>
          You agree to provide accurate, current, and complete information when you
          register, and to keep it up to date. You are responsible for safeguarding your
          login credentials, for all configuration performed under your account (including
          API keys and QR-linked WhatsApp numbers), and for all activity that occurs under
          your account. Notify us without delay at {SUPPORT_EMAIL} if you suspect any
          unauthorized access.
        </p>
      </LegalSection>

      <LegalSection heading="3. Plans, trial, and billing">
        <p>
          The Service is offered on a subscription basis. The current plans are:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>Trial</strong> — free for 7 days, up to 100 contacts, with the chatbot, Cloud API access, chat tags, and notes included.</li>
          <li><strong>Platinum</strong> — USD 499 per 30-day period, up to 10,000 contacts, including 5 QR accounts, QR API access, and the WhatsApp Warmer.</li>
          <li><strong>Pro Plan</strong> — USD 999 per 30-day period, up to 10,000 contacts, including 20 QR accounts, QR API access, and the WhatsApp Warmer.</li>
          <li><strong>Volume plan</strong> — custom pricing for requirements above 10,000 contacts or 20 QR accounts, agreed in writing.</li>
        </ul>
        <p>
          The trial requires no credit card and converts to nothing automatically: when it
          ends, the workspace simply stops sending until you choose a paid plan. Plan
          prices, contact limits, and add-on quantities are the ones shown on our pricing
          page at the time your subscription starts.
        </p>
        <p>
          <strong>Auto-renewal.</strong> Paid subscriptions renew automatically for
          successive 30-day periods until you cancel. We will remind you by email before
          each renewal. You can cancel at any time from your workspace settings or by
          writing to {SUPPORT_EMAIL}; cancellation is as simple as subscribing and takes
          effect immediately for future billings. After cancellation your plan stays
          active until the end of the period you already paid for. Refunds are governed by
          our <Link href="/refunds" className="text-green-700 underline-offset-2 hover:underline">Refund Policy</Link>,
          which forms part of these Terms.
        </p>
        <p>
          <strong>Price changes.</strong> We may change plan prices or introduce new
          charges. Any increase to your plan is announced at least 30 days before it
          applies to you, and takes effect only from your next renewal after that notice.
          Third-party fees charged by channel providers (for example Meta messaging or
          conversation fees) are outside our control and are billed by those providers
          under their own terms.
        </p>
        <p>
          You are responsible for paying all applicable taxes, duties, and similar
          charges, and for any fees your bank or payment provider adds. Where required by
          law, we add applicable tax to our invoices.
        </p>
      </LegalSection>

      <LegalSection heading="4. Acceptable use">
        <p>
          You agree you will use the Service only for lawful purposes. Without limiting
          that, you must not:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>send unsolicited bulk messages, spam, or messages that violate the WhatsApp Business Messaging Policy, WhatsApp Commerce Policy, Meta Platform Terms, Telegram Terms of Service, or any equivalent channel policy;</li>
          <li>contact people without a lawful basis, including any consent required by the laws that apply to you (for example Indonesian Law No. 27 of 2022 on Personal Data Protection, or the EU GDPR if you message people in the European Economic Area);</li>
          <li>use purchased, scraped, or otherwise illegitimately obtained contact lists;</li>
          <li>impersonate any person or entity, or misrepresent your identity or the commercial nature of a message;</li>
          <li>distribute malware or other harmful code, or attempt to gain unauthorized access to the Service, other customers&apos; workspaces, or any connected channel;</li>
          <li>probe, scan, or test the vulnerability of the Service, or circumvent rate limits, plan limits, or security controls;</li>
          <li>resell, sublicense, or provide the Service to third parties as a service bureau without our prior written consent;</li>
          <li>infringe any intellectual property, privacy, or other rights of any person.</li>
        </ul>
        <p>
          You are solely responsible for the content you send, the contacts you upload,
          and your compliance with the policies of every connected channel. A channel
          provider (for example Meta) may restrict or ban a phone number or account that
          violates its policies; such actions do not entitle you to a refund of fees paid
          to us, though we will reasonably assist you in understanding the cause.
        </p>
        <p>
          If we receive credible reports of abuse from a channel provider or from message
          recipients, we may investigate and, where the evidence supports it, restrict
          sending from the affected workspace until the issue is resolved. We will tell
          you why when we do, and how to fix it.
        </p>
      </LegalSection>

      <LegalSection heading="5. Your data and license to us">
        <p>
          You retain ownership of all content you upload or generate through the Service,
          including contact lists, message templates, chatbot flows, campaign content, and
          analytics derived from your account (&quot;Customer Data&quot;).
        </p>
        <p>
          To provide the Service, you grant us a limited, revocable, non-exclusive,
          non-transferable license to host, store, process, back up, and transmit Customer
          Data as needed to operate the features you use (for example delivering your
          messages through connected channels). This license exists only for that purpose,
          it does not permit us to sell your data or use it to build products for others,
          and it ends when you delete the data or close your account, subject to the
          deletion and backup windows described in our{" "}
          <Link href="/privacy" className="text-green-700 underline-offset-2 hover:underline">Privacy Policy</Link>.
        </p>
        <p>
          We will process personal data contained in Customer Data only on your behalf
          and on your documented instructions, as described in the Privacy Policy. Where
          applicable law requires a data processing agreement, we will sign one on request.
        </p>
      </LegalSection>

      <LegalSection heading="6. AI features">
        <p>
          Parts of the Service use artificial intelligence, including AI-generated
          replies and translations, AI-generated automation flows, and AI call agents that
          can conduct WhatsApp voice calls. AI output is generated automatically and may
          be inaccurate, incomplete, or unsuitable for your situation. You are
          responsible for reviewing AI output before sending it, and for every message
          that is sent with or without human review.
        </p>
        <p>
          AI features must not be configured to present a bot as a human when the law or
          channel policy requires disclosure, to give legal, medical, or financial advice,
          or to make decisions with legal or similarly significant effects on a person
          without human review. We do not use Customer Data to train general-purpose AI
          models for use by other customers; model improvements use aggregated,
          de-identified usage information only.
        </p>
      </LegalSection>

      <LegalSection heading="7. Third-party services">
        <p>
          The Service interoperates with third parties: Meta (WhatsApp Business Platform,
          Instagram, Messenger), Telegram, Google services, your SMTP providers, your
          databases, and any external APIs you connect. Those services are governed by
          their own terms and privacy policies, and we are not responsible for their
          availability, pricing, policy enforcement, or actions. If a third party changes
          or withdraws an API we depend on, we will use reasonable efforts to restore
          functionality but cannot guarantee any particular feature will remain available.
        </p>
        <p>
          Your interactions with your own customers (message recipients) are between you
          and them. We are not a party to those relationships, and we are not liable for
          their content or conduct.
        </p>
      </LegalSection>

      <LegalSection heading="8. Intellectual property">
        <p>
          The Service, including its software, user interface, documentation, and
          trademarks, is owned by {BRAND_NAME} and its licensors and is protected by
          copyright, trade secret, and other laws. Except for the limited license in
          Section 5, these Terms transfer no intellectual property rights to you. You may
          not copy, modify, reverse engineer, decompile, or create derivative works of the
          Service, or use it to build a competing product, and you must keep all
          proprietary notices intact.
        </p>
        <p>
          If you send us feedback or feature suggestions, you grant us a perpetual,
          irrevocable, worldwide, royalty-free license to use that feedback to improve
          the Service without attribution or obligation. Please do not share information
          you consider confidential as feedback.
        </p>
      </LegalSection>

      <LegalSection heading="9. Availability, maintenance, and support">
        <p>
          We target high availability, but we do not promise uninterrupted operation.
          We may perform maintenance, deploy updates, or temporarily suspend features;
          we will use reasonable efforts to schedule disruptive maintenance at low-usage
          times and announce it in advance where practical. You can reach support at
          {" "}{SUPPORT_EMAIL}.
        </p>
      </LegalSection>

      <LegalSection heading="10. Suspension and termination">
        <p>
          <strong>By you.</strong> You may close your account and stop using the Service
          at any time, without notice and without penalty, from your workspace settings or
          by contacting {SUPPORT_EMAIL}.
        </p>
        <p>
          <strong>By us.</strong> We may restrict or suspend your access if we reasonably
          believe the Service is being used unlawfully or in breach of Section 4, that it
          threatens the security or integrity of the platform or a connected channel, or
          that it exposes us or others to liability. Where the situation allows, we will
          give you written notice describing the breach and at least 7 days to cure it
          before suspending a paid account; for urgent security or channel-provider
          enforcement matters we may act immediately and inform you as soon as practical.
        </p>
        <p>
          We may terminate these Terms with 30 days&apos; written notice if we discontinue
          the Service or a plan you subscribe to, in which case you will receive a
          pro-rata refund of prepaid fees for the unused part of the period.
        </p>
        <p>
          On termination for breach by you, no refund of fees already paid is due except
          as provided in the Refund Policy. On any termination, we will make your exported
          data available for retrieval for a reasonable period (at least 30 days) before
          deletion.
        </p>
      </LegalSection>

      <LegalSection heading="11. Disclaimers">
        <p>
          The Service is provided &quot;as is&quot; and &quot;as available&quot;. To the
          extent permitted by applicable law, we disclaim all warranties, express or
          implied, including merchantability, fitness for a particular purpose, and
          non-infringement. We do not warrant that the Service will be error-free or that
          message delivery, channel approvals, or third-party integrations will succeed;
          delivery depends on factors outside our control, including channel providers
          and recipients&apos; networks.
        </p>
        <p>
          Nothing in these Terms excludes or limits rights you hold under Indonesian
          consumer protection law (Law No. 8 of 1999) or other mandatory law, including
          guarantees that cannot lawfully be excluded.
        </p>
      </LegalSection>

      <LegalSection heading="12. Limitation of liability">
        <p>
          To the maximum extent permitted by law, {BRAND_NAME} is not liable for indirect,
          incidental, special, or consequential damages, or for lost profits, revenue,
          goodwill, or data, arising from or relating to these Terms or the Service.
        </p>
        <p>
          Our total aggregate liability for all claims arising out of or relating to the
          Service is limited to the greater of (i) USD 100 and (ii) the amounts you paid
          us in the 12 months before the event giving rise to the claim. This cap does not
          limit liability for death or personal injury, for fraud, or for liabilities that
          cannot lawfully be capped.
        </p>
      </LegalSection>

      <LegalSection heading="13. Indemnification">
        <p>
          You will defend and indemnify us against third-party claims, and reasonable
          costs and attorneys&apos; fees, arising from (i) the content you send or the
          contacts you upload, (ii) your breach of these Terms, or (iii) your violation of
          applicable law or a channel provider&apos;s policies. We will notify you promptly
          of any claim we become aware of, and you may not settle a claim without our
          written consent. We may participate in the defense with our own counsel at our
          expense.
        </p>
      </LegalSection>

      <LegalSection heading="14. Force majeure">
        <p>
          We are not liable for delay or failure to perform caused by events beyond our
          reasonable control, including natural disasters, war, civil unrest, strikes,
          failures of telecommunications or cloud infrastructure, and governmental action.
          If a force majeure event continues for more than 60 days, either party may
          terminate the subscription and receive a pro-rata refund of prepaid fees.
        </p>
      </LegalSection>

      <LegalSection heading="15. Governing law and dispute resolution">
        <p>
          These Terms are governed by the laws of the Republic of Indonesia, including
          Law No. 11 of 2008 as amended (Electronic Information and Transactions), Law
          No. 27 of 2022 (Personal Data Protection), and Law No. 8 of 1999 (Consumer
          Protection), without regard to conflict-of-law rules.
        </p>
        <p>
          Before filing a claim, the parties will try in good faith for 30 days to
          resolve the dispute through direct discussion, initiated by written notice to
          {" "}{SUPPORT_EMAIL}. If the dispute is not resolved, it will be brought before
          the competent courts of the Republic of Indonesia. Nothing in these Terms
          prevents you from bringing an individual claim in a court or consumer dispute
          body that has mandatory jurisdiction, or from exercising rights that Indonesian
          consumer law grants you.
        </p>
      </LegalSection>

      <LegalSection heading="16. Changes to these Terms">
        <p>
          We may update these Terms. If a change is material, we will notify you by email
          to the address on file and by a prominent notice in the product at least 14 days
          before it takes effect, and you may cancel before the change applies without
          penalty. Changes never apply retroactively to past transactions. If you continue
          using the Service after the effective date, the updated Terms apply.
        </p>
      </LegalSection>

      <LegalSection heading="17. General">
        <p>
          These Terms, together with the Privacy Policy, the Refund Policy, and any plan
          order form or volume agreement we sign with you, are the entire agreement about
          the Service. If a provision is unenforceable, it is modified to the minimum
          extent necessary and the rest remains in effect. Our failure to enforce a
          provision is not a waiver. You may not assign these Terms without our prior
          written consent; we may assign them as part of a merger, acquisition, or sale of
          assets. Notices to you may be sent by email to the address on file; notices to us
          go to {SUPPORT_EMAIL}. The Service is not directed to persons subject to sanctions
          or export restrictions that prohibit their use of it.
        </p>
      </LegalSection>

      <LegalSection heading="18. Contact">
        <p>
          Questions, notices, and legal correspondence:{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-green-700 underline-offset-2 hover:underline">{SUPPORT_EMAIL}</a>.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
