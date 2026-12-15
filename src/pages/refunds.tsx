// Refund Policy for ZeeZee, consistent with the billing section of the Terms:
// 30-day auto-renewing subscription, 7-day refund window, easy cancellation,
// clear non-refundable cases, and payout timelines.
import Link from "next/link";
import { LegalLayout, LegalSection } from "@/components/legal";
import { BRAND_NAME, SUPPORT_EMAIL } from "@/lib/brand";

export default function RefundsPage() {
  return (
    <LegalLayout
      title="Refund Policy"
      description={`${BRAND_NAME} refund policy: eligibility windows, how to request a refund, what is not refundable, and payout timelines for subscription payments.`}
      path="/refunds"
    >
      <p>
        This Refund Policy explains when {BRAND_NAME} refunds subscription payments for
        the ZeeZee omnichannel CRM and automation platform. It forms part of our{" "}
        <Link href="/terms" className="text-green-700 underline-offset-2 hover:underline">Terms of Service</Link>.
        Nothing here limits rights you have under Indonesian consumer protection law
        (Law No. 8 of 1999) or other mandatory law that applies to you.
      </p>

      <LegalSection heading="1. Billing cycle">
        <p>
          Paid plans (Platinum and Pro Plan) are billed in advance for successive 30-day
          periods. Subscriptions renew automatically at the end of each period until
          canceled, and we send a reminder email before every renewal. The 7-day trial is
          free and requires no credit card, so there is nothing to refund for it.
        </p>
      </LegalSection>

      <LegalSection heading="2. Canceling">
        <p>
          You can cancel at any time from your workspace settings or by emailing{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-green-700 underline-offset-2 hover:underline">{SUPPORT_EMAIL}</a>{" "}
          from the address on your account. Canceling stops all future renewals and takes
          effect immediately. Your plan stays active, with all limits and features, until
          the end of the period you already paid for — we do not cut access early.
        </p>
      </LegalSection>

      <LegalSection heading="3. When you can get a refund">
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>First subscription, within 7 days.</strong> If you are a new paying customer and request a refund within 7 days of your first payment, we refund it in full. This is the main case: try the Service on a paid plan for up to a week, risk-free.</li>
          <li><strong>Service failure.</strong> If a core function of the Service (inbox, chatbot, campaigns, or the Cloud API connection) was unavailable for a continuous period of more than 48 hours in a paid period and we could not restore it, we refund the affected period or credit the next one, at your choice.</li>
          <li><strong>Wrong or duplicate charge.</strong> If we charged you in error, twice, or after you canceled, we refund that charge in full, no conditions.</li>
          <li><strong>Renewal charged after a cancellation request.</strong> If a renewal went through even though you asked us to cancel before the renewal date, we refund it in full.</li>
          <li><strong>Our termination or discontinuation.</strong> If we terminate your account without cause, or discontinue the Service or your plan, we refund the unused pro-rata portion of the period.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="4. What is not refundable">
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>Renewals after the first payment</strong>, where the Service was used after the 7-day window — cancel instead; cancellation always stops the next charge.</li>
          <li><strong>Channel provider actions</strong>: Meta or Telegram suspending, restricting, or banning your number or business account, or refusing to approve templates, does not qualify for a refund of our subscription fees. We will help you understand and fix the cause.</li>
          <li><strong>Misuse</strong>: no refund is due for periods in which your account was restricted for spam, unlawful content, or other breaches of Section 4 of the Terms.</li>
          <li><strong>Third-party fees</strong>: charges by channel providers (for example Meta conversation fees), your bank, or currency conversion costs.</li>
          <li><strong>Add-on consumption</strong>: QR account slots and similar add-ons are included in plan pricing and are not separately refundable once the period is in use.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="5. How to request a refund">
        <p>
          Email <a href={`mailto:${SUPPORT_EMAIL}`} className="text-green-700 underline-offset-2 hover:underline">{SUPPORT_EMAIL}</a>{" "}
          with your account email, the payment date and amount, and the reason. You do not
          need a specific form or format. We review requests within 5 business days and
          reply with the decision and the reason. If approved, refunds go back to the
          original payment method within 5 to 10 business days, in the currency you were
          charged minus any non-refundable bank or conversion fees on your side.
        </p>
      </LegalSection>

      <LegalSection heading="6. Plan changes and proration">
        <p>
          Upgrading from Platinum to Pro Plan (or adding a volume plan) takes effect
          immediately and we charge only the pro-rata difference for the rest of the
          current period. Downgrades apply at the next renewal; we do not charge
          downgrade fees and do not refund the difference for the current period, since the
          higher plan remains available to you until it ends.
        </p>
      </LegalSection>

      <LegalSection heading="7. Chargebacks">
        <p>
          Please contact us before filing a chargeback — in most cases we can resolve the
          issue or issue a refund faster than a bank dispute. If a chargeback is filed, we
          may suspend the account until it is resolved, as payment providers require.
        </p>
      </LegalSection>

      <LegalSection heading="8. Contact">
        <p>
          Refund questions:{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-green-700 underline-offset-2 hover:underline">{SUPPORT_EMAIL}</a>.
          See also our <Link href="/terms" className="text-green-700 underline-offset-2 hover:underline">Terms of Service</Link> and{" "}
          <Link href="/privacy" className="text-green-700 underline-offset-2 hover:underline">Privacy Policy</Link>.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
