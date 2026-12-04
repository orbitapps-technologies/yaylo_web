import type { Metadata } from 'next'
import Link from 'next/link'
import { EmailLink, LegalPage, type LegalSection } from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms & Conditions governing the use of Yaylo - Men’s Social App, a product of OrbitApps Technologies LLP.',
  alternates: { canonical: '/terms' },
}

const sections: LegalSection[] = [
  {
    id: 'agreement',
    title: 'Agreement to Terms',
    content: (
      <>
        <p>
          These Terms &amp; Conditions (&quot;Terms&quot;) form a legally binding agreement between you (&quot;you&quot;
          or &quot;User&quot;) and <strong>OrbitApps Technologies LLP</strong>, Koramangala, Bengaluru, Karnataka, India
          (&quot;OrbitApps&quot;, &quot;we&quot;, &quot;us&quot;), governing your access to and use of{' '}
          <strong>Yaylo - Men’s Social App</strong> (&quot;Yaylo&quot; or the &quot;App&quot;).
        </p>
        <p>
          By creating an account or using the App, you agree to these Terms and our{' '}
          <Link href="/privacy">Privacy Policy</Link>. If you do not agree, you must not use Yaylo.
        </p>
      </>
    ),
  },
  {
    id: 'eligibility',
    title: 'Eligibility (Strictly 18+)',
    content: (
      <>
        <p>
          You must be <strong>at least 18 years of age</strong> to create an account or use Yaylo. By using the App, you
          represent and warrant that:
        </p>
        <ul>
          <li>You are 18 years of age or older.</li>
          <li>You are legally capable of entering into a binding contract under Indian law.</li>
          <li>You are not prohibited from using the App under any applicable law.</li>
          <li>You have not previously been banned from Yaylo.</li>
        </ul>
        <p>Accounts found to belong to anyone under 18 will be terminated immediately and all data deleted.</p>
      </>
    ),
  },
  {
    id: 'account',
    title: 'Your Account',
    content: (
      <ul>
        <li>You sign in using Google Sign-In; you are responsible for keeping your Google account secure.</li>
        <li>You must provide accurate information and must not impersonate any person or entity.</li>
        <li>You may maintain only one account, which is personal and non-transferable.</li>
        <li>You are responsible for all activity that occurs under your account.</li>
      </ul>
    ),
  },
  {
    id: 'community-guidelines',
    title: 'User-Generated Content & Community Guidelines',
    content: (
      <>
        <p>
          You are solely responsible for the content you post, including photos, bio, and messages. Yaylo has a{' '}
          <strong>zero-tolerance policy</strong> for objectionable content and abusive users. You must not post, share, or
          engage in:
        </p>
        <ul>
          <li>
            <strong>Harassment</strong>, bullying, threats, stalking, intimidation, or unwanted repeated contact.
          </li>
          <li>
            <strong>Hate speech</strong> or content that attacks people based on race, ethnicity, religion, caste,
            nationality, disability, sexual orientation, gender identity, or any other protected characteristic.
          </li>
          <li>
            <strong>Nudity</strong>, sexually explicit material, or pornographic content of any kind.
          </li>
          <li>
            <strong>Spam</strong>, scams, solicitation, advertising, or commercial promotion.
          </li>
          <li>
            <strong>Illegal activities</strong>, including drug sales, prostitution, human trafficking, fraud, or any
            content that violates Indian law.
          </li>
          <li>Any content involving or sexualizing minors (reported to authorities immediately).</li>
          <li>Violent, graphic, or self-harm promoting content.</li>
          <li>Fake profiles, impersonation, or misleading information.</li>
          <li>Sharing another person&apos;s private information without consent.</li>
        </ul>
        <p>
          By posting content, you grant OrbitApps a non-exclusive, royalty-free, worldwide licence to host, store, and
          display that content solely to operate and provide the App.
        </p>
      </>
    ),
  },
  {
    id: 'report-block',
    title: 'Reporting, Blocking & Enforcement',
    content: (
      <>
        <p>
          Users can <strong>Report</strong> and <strong>Block</strong> any abusive or inappropriate profile directly
          inside the Yaylo app from that user&apos;s profile or chat screen. Blocked users can no longer see your profile
          or message you.
        </p>
        <p>
          Our moderation team reviews all reports and acts on objectionable content within 24 hours, including removing
          content and ejecting offending users.{' '}
          <strong>
            OrbitApps Technologies LLP reserves the right to suspend or terminate any account that violates these Terms,
            immediately and without prior notice.
          </strong>{' '}
          We may also report illegal activity to law enforcement authorities.
        </p>
      </>
    ),
  },
  {
    id: 'safety',
    title: 'Your Safety',
    content: (
      <p>
        OrbitApps does not conduct criminal background checks on users. You are solely responsible for your interactions
        with other users, online and offline. Always meet in public places, tell a friend about your plans, and never
        share financial information. Report any suspicious behaviour immediately.
      </p>
    ),
  },
  {
    id: 'purchases',
    title: 'In-App Purchases',
    content: (
      <p>
        Certain features may be offered as paid subscriptions processed through Cashfree Payments via UPI AutoPay
        (such as the ₹1 trial authorization followed by ₹990/month recurring billing). Refunds and cancellations are
        governed by our <Link href="/refund">Refund &amp; Cancellation Policy</Link>.
      </p>
    ),
  },
  {
    id: 'ip',
    title: 'Intellectual Property',
    content: (
      <p>
        The Yaylo name, logo, design, software, and all related content (excluding user content) are the exclusive
        property of OrbitApps Technologies LLP. You may not copy, modify, distribute, reverse engineer, or create
        derivative works without our written permission.
      </p>
    ),
  },
  {
    id: 'termination',
    title: 'Termination',
    content: (
      <p>
        You may stop using Yaylo and delete your account at any time (see{' '}
        <Link href="/delete-account">Account Deletion</Link>). We may suspend or terminate your access at any time for
        violation of these Terms, legal requirements, or to protect the community.
      </p>
    ),
  },
  {
    id: 'liability',
    title: 'Disclaimers & Limitation of Liability',
    content: (
      <p>
        Yaylo is provided on an &quot;as is&quot; and &quot;as available&quot; basis. To the maximum extent permitted by
        law, OrbitApps shall not be liable for any indirect, incidental, special, or consequential damages, or for the
        conduct of any user, arising from your use of the App. Our total liability shall not exceed the amount you paid
        to us in the 6 months preceding the claim.
      </p>
    ),
  },
  {
    id: 'law',
    title: 'Governing Law & Jurisdiction',
    content: (
      <p>
        These Terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the
        courts in Bengaluru, Karnataka.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    content: (
      <p>
        Questions about these Terms? Contact OrbitApps Technologies LLP, Koramangala, Bengaluru, Karnataka, India at{' '}
        <EmailLink />.
      </p>
    ),
  },
]

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms & Conditions"
      intro={
        <p>
          Please read these Terms carefully before using Yaylo - Men’s Social App. They set out your rights and
          responsibilities and our community standards.
        </p>
      }
      sections={sections}
    />
  )
}
