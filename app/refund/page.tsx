import type { Metadata } from 'next'
import { EmailLink, LegalPage, type LegalSection } from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'Refund & Cancellation Policy',
  description:
    'Refund & Cancellation Policy for in-app purchases and subscriptions in Yaylo - Men’s Social App by OrbitApps Technologies LLP.',
  alternates: { canonical: '/refund' },
}

const sections: LegalSection[] = [
  {
    id: 'scope',
    title: 'Scope',
    content: (
      <p>
        This Refund &amp; Cancellation Policy applies to all subscriptions and paid digital features offered by{' '}
        <strong>OrbitApps Technologies LLP</strong> within <strong>Yaylo - Men’s Social App</strong> (₹1 trial
        authorization followed by ₹990/month recurring subscription). All payments are processed securely through{' '}
        <strong>Cashfree Payments</strong> via UPI AutoPay; we do not store your UPI PIN or bank credentials.
      </p>
    ),
  },
  {
    id: 'cancellation',
    title: 'Subscription Cancellation',
    content: (
      <>
        <p>
          UPI AutoPay subscriptions renew automatically every 30 days (₹990/month after the 24-hour ₹1 trial) unless
          cancelled before the next scheduled debit. You can cancel your UPI AutoPay mandate at any time:
        </p>
        <ol>
          <li>Open your UPI app (Google Pay, PhonePe, Paytm, BHIM, or Amazon Pay).</li>
          <li>
            Go to <strong>AutoPay / Mandates / Recurring Payments</strong>.
          </li>
          <li>
            Select the <strong>Yaylo / OrbitApps Technologies LLP</strong> mandate and tap <strong>Revoke / Cancel</strong>.
          </li>
        </ol>
        <p>
          You may also cancel by requesting account deletion, which attempts to cancel active AutoPay mandates with
          Cashfree. After cancellation, paid-cycle access continues until the end of the current billing period.
        </p>
      </>
    ),
  },
  {
    id: 'eligible',
    title: 'When Refunds Are Applicable',
    content: (
      <ul>
        <li>You were charged more than once for the same purchase (duplicate charge).</li>
        <li>You were charged but the purchased feature was never delivered to your account.</li>
        <li>A technical error on our side prevented you from using a paid feature for a substantial period.</li>
        <li>An unauthorised transaction was made on your account (reported within 48 hours).</li>
        <li>A subscription renewed after a valid cancellation request.</li>
      </ul>
    ),
  },
  {
    id: 'not-eligible',
    title: 'When Refunds Are Not Applicable',
    content: (
      <ul>
        <li>Partially used subscription periods, except where required by law.</li>
        <li>Consumable digital items (e.g., boosts) that have already been used.</li>
        <li>Change of mind after the feature has been delivered and used.</li>
        <li>Accounts suspended or terminated for violating our Terms &amp; Conditions.</li>
      </ul>
    ),
  },
  {
    id: 'how-to-request',
    title: 'How to Request a Refund',
    content: (
      <>
        <p>You can request a refund by emailing us directly:</p>
        <ol>
          <li>
            <strong>Email:</strong> Write to <EmailLink /> with the subject &quot;Refund Request&quot; and include your
            registered Google email, Cashfree subscription or payment ID, transaction date, and reason for the request.
          </li>
        </ol>
      </>
    ),
  },
  {
    id: 'timeline',
    title: 'Processing Timeline',
    content: (
      <p>
        We acknowledge refund requests within 48 hours. Approved refunds are processed within{' '}
        <strong>5–7 business days</strong>, in accordance with Indian consumer protection norms (Consumer Protection Act,
        2019 and E-Commerce Rules, 2020). Refunds are issued via Cashfree Payments to the original UPI payment method. Your bank or
        payment provider may take additional time to reflect the credit.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    content: (
      <p>
        For billing questions or disputes, contact OrbitApps Technologies LLP, Koramangala, Bengaluru, Karnataka, India
        at <EmailLink />.
      </p>
    ),
  },
]

export default function RefundPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Refund & Cancellation Policy"
      intro={<p>Clear, fair rules for in-app purchases and subscriptions in Yaylo - Men’s Social App.</p>}
      sections={sections}
    />
  )
}
