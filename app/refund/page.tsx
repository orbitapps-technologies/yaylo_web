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
        This Refund &amp; Cancellation Policy applies to all in-app purchases, subscriptions, and paid digital features
        offered by <strong>OrbitApps Technologies LLP</strong> within <strong>Yaylo - Men’s Social App</strong>. All
        payments are processed securely through <strong>Google Play Billing</strong>; we do not store your card or
        payment details.
      </p>
    ),
  },
  {
    id: 'cancellation',
    title: 'Subscription Cancellation',
    content: (
      <>
        <p>Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current period.</p>
        <ol>
          <li>Open the Google Play Store app on your device.</li>
          <li>
            Tap your profile icon → <strong>Payments &amp; subscriptions</strong> → <strong>Subscriptions</strong>.
          </li>
          <li>
            Select <strong>Yaylo</strong> and tap <strong>Cancel subscription</strong>.
          </li>
        </ol>
        <p>
          After cancellation, you will retain access to premium features until the end of the current billing period. Deleting
          the app or your account does not automatically cancel a Google Play subscription.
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
        <p>You can request a refund through either of these channels:</p>
        <ol>
          <li>
            <strong>Google Play:</strong> Within 48 hours of purchase, visit{' '}
            <a href="https://play.google.com/store/account/orderhistory" target="_blank" rel="noopener noreferrer">
              Google Play order history
            </a>
            , select the Yaylo purchase, and choose <strong>Request a refund</strong>. Requests after 48 hours should be
            sent to us directly.
          </li>
          <li>
            <strong>Email:</strong> Write to <EmailLink /> with the subject &quot;Refund Request&quot; and include your
            registered email, the Google Play order ID (starts with GPA.), purchase date, and reason for the request.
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
        2019 and E-Commerce Rules, 2020). Refunds are issued to the original payment method via Google Play. Your bank or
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
