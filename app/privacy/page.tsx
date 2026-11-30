// Privacy Policy for the relaunched Oikaro (property research + CMA only)

import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPageLayout from '@/components/layout/LegalPageLayout';
import { SUPPORT_EMAIL } from '@/lib/support-email';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Oikaro collects, uses, shares and protects information.',
  robots: { index: true, follow: true },
};

const h2 = 'font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4';
const h3 = 'font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6';
const p = 'text-mkt-secondary leading-relaxed mb-4';
const ul = 'list-disc list-inside text-mkt-secondary space-y-2 mb-4';
const section = 'mb-8';
const link = 'text-mkt-secondary hover:text-mkt-foreground underline';

export default function PrivacyPage() {
  return (
    <LegalPageLayout title="Privacy Policy" updated="November 29, 2026">
      <section className={section}>
        <h2 className={h2}>Introduction</h2>
        <p className={p}>
          Oikaro is owned and operated by GreatRock LLC (&quot;Oikaro,&quot; &quot;we,&quot; &quot;us,&quot; or
          &quot;our&quot;). This policy explains what information we collect when you use oikaro.com and the Oikaro app
          (the &quot;Service&quot;), how we use and share it, and the choices you have. It should be read with our{' '}
          <Link href="/terms" className={link}>Terms of Service</Link>.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>Information We Collect From You</h2>
        <h3 className={h3}>Account information</h3>
        <ul className={ul}>
          <li>Your name and email address</li>
          <li>
            If you sign in with Google: your Google account email, name and profile picture. We do not get access to your
            Gmail, Calendar, Drive or other Google data
          </li>
          <li>If you sign up with email: a password, which is stored in hashed form by our authentication provider</li>
        </ul>
        <h3 className={h3}>Billing information</h3>
        <p className={p}>
          Payments are handled by Stripe. We receive and store your Stripe customer ID, plan, subscription status,
          billing dates and purchase history. We never see or store your full card number.
        </p>
        <h3 className={h3}>Search and usage information</h3>
        <ul className={ul}>
          <li>Addresses you search and the settings you choose for a CMA (property type, radius, time range)</li>
          <li>
            Results of your searches, saved to your account for a limited time (typically 7 days) so you can reopen them
            without using another credit
          </li>
          <li>
            A list of your recent searches and recent results, stored in your own browser (local storage) on the device
            you use
          </li>
          <li>How many research credits you have used and bought</li>
        </ul>
        <h3 className={h3}>Messages you send us</h3>
        <p className={p}>
          If you contact us, use the contact form or send feedback in the app, we keep what you send and your email so we
          can reply.
        </p>
        <h3 className={h3}>Information collected automatically</h3>
        <ul className={ul}>
          <li>Technical data such as IP address, browser, device type and pages viewed, collected in server logs</li>
          <li>Cookies needed to keep you signed in</li>
          <li>
            The Meta (Facebook) Pixel on our marketing pages and signup flow, which tells Meta when someone views a page,
            signs up or subscribes, so we can measure and improve our ads. See &quot;Advertising and the Meta Pixel&quot;
            below
          </li>
        </ul>
      </section>

      <section className={section}>
        <h2 className={h2}>Information About Property Owners</h2>
        <p className={p}>
          When you search an address, the Service shows information about that property and its owner of record —
          including names, phone numbers, email addresses and mailing addresses — obtained from third-party data
          providers (Rentcast and BatchData) that compile it from county public records and other sources. We do not
          collect this information from the property owners themselves.
        </p>
        <p className={p}>
          We keep these results only as long as needed to show them to the customer who ran the search (typically up to 7
          days in our systems), and we do not sell them or use them for our own marketing. If you believe your
          information appears in Oikaro and want it removed from our systems, email {SUPPORT_EMAIL}. Because the data
          originates with our providers, we will also tell you how to contact them to opt out at the source.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>How We Use Information</h2>
        <ul className={ul}>
          <li>To run the Service: create your account, perform searches, show results and track credits</li>
          <li>To process payments, refunds and the money-back guarantee</li>
          <li>To send service emails, such as receipts, account notices and replies to your questions</li>
          <li>To keep the Service secure, prevent abuse and enforce our Terms</li>
          <li>To understand how the Service is used and improve it</li>
          <li>To measure and improve our advertising</li>
          <li>To meet legal obligations</li>
        </ul>
        <p className={p}>
          We do not sell your personal information, and we do not use the contents of your searches to advertise to you.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>Who We Share Information With</h2>
        <p className={p}>We share information only with service providers that help us run Oikaro:</p>
        <ul className={ul}>
          <li>
            <strong>Supabase</strong> — database and authentication (account, credits and saved results)
          </li>
          <li>
            <strong>Vercel</strong> — website hosting and server logs
          </li>
          <li>
            <strong>Stripe</strong> — payments and subscriptions
          </li>
          <li>
            <strong>Google</strong> — sign-in with Google
          </li>
          <li>
            <strong>Rentcast</strong> — receives the addresses you search, to return property, listing and sales data
          </li>
          <li>
            <strong>BatchData</strong> — receives the addresses you search, to return owner contact information (skip
            tracing)
          </li>
          <li>
            <strong>OpenAI</strong> — receives property and comparable-sales data for CMA analysis. We do not send your
            name or email
          </li>
          <li>
            <strong>Mapbox</strong> — address suggestions as you type, and maps
          </li>
          <li>
            <strong>Resend</strong> — sending our emails
          </li>
          <li>
            <strong>Meta</strong> — advertising measurement through the Meta Pixel
          </li>
        </ul>
        <p className={p}>
          We may also disclose information if required by law, to protect our rights or the safety of others, or as part
          of a merger, acquisition or sale of the business.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>Advertising and the Meta Pixel</h2>
        <p className={p}>
          We use the Meta Pixel to find out whether our Facebook and Instagram ads lead people to sign up or subscribe.
          It can collect information such as pages visited, actions taken (like completing a signup), browser details and
          identifiers from Meta cookies. Meta may use this to measure ads and, under its own policies, to show you ads.
          You can control this in your{' '}
          <a href="https://www.facebook.com/adpreferences" target="_blank" rel="noopener noreferrer" className={link}>
            Meta ad preferences
          </a>{' '}
          or by blocking third-party cookies in your browser.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>How Long We Keep Information</h2>
        <ul className={ul}>
          <li>Account and credit records: while your account is open</li>
          <li>Saved search results: typically up to 7 days</li>
          <li>Billing records: as long as needed for tax, accounting and legal purposes</li>
          <li>Server logs: for a limited time set by our hosting provider</li>
        </ul>
        <p className={p}>
          When you delete your account, we delete your account data, saved results and usage records within 30 days,
          except billing records we must keep by law. Data in your browser&apos;s local storage stays on your device until
          you clear it.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>Security</h2>
        <p className={p}>
          We use encryption in transit (HTTPS), access controls that limit each user to their own data, and reputable
          infrastructure providers. No system is perfectly secure, so we cannot guarantee absolute security.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>Your Choices and Rights</h2>
        <ul className={ul}>
          <li>
            <strong>Access or correct:</strong> view and update your account details in the app, or email us
          </li>
          <li>
            <strong>Delete:</strong> delete your account anytime from the Plan &amp; Credits page, or see{' '}
            <Link href="/data-deletion" className={link}>Data Deletion</Link>
          </li>
          <li>
            <strong>Google sign-in:</strong> remove Oikaro&apos;s access at{' '}
            <a
              href="https://myaccount.google.com/connections"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              myaccount.google.com/connections
            </a>
          </li>
          <li>
            <strong>Emails:</strong> service emails about your account are required while it is open; we will not send
            marketing emails without giving you a way to unsubscribe
          </li>
        </ul>
        <h3 className={h3}>California residents</h3>
        <p className={p}>
          If you live in California, you have the right to know what personal information we collect and how we use and
          share it, to request a copy, to request correction or deletion, to opt out of the &quot;sale&quot; or
          &quot;sharing&quot; of personal information for cross-context behavioral advertising, and not to be treated
          differently for exercising these rights. We do not sell personal information for money. Our use of the Meta
          Pixel may be considered &quot;sharing&quot; for advertising; to opt out, email {SUPPORT_EMAIL} with the subject
          &quot;Do not share&quot; or use a browser that sends the Global Privacy Control signal. To make any request,
          email us from the address on your account; we may need to verify your identity, and we will respond within the
          time required by law.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>Children</h2>
        <p className={p}>
          The Service is for business use by adults and is not directed to anyone under 18. We do not knowingly collect
          information from children. If you believe a child has given us information, contact us and we will delete it.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>Where Data Is Processed</h2>
        <p className={p}>
          Oikaro is operated from the United States, and our service providers process data in the United States and
          possibly other countries. By using the Service you understand your information will be processed there.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>Changes to This Policy</h2>
        <p className={p}>
          We may update this policy. We will change the date at the top and, for material changes, notify you by email or
          in the app.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>Contact</h2>
        <p className={p}>
          GreatRock LLC (Oikaro) — email{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} className={link}>
            {SUPPORT_EMAIL}
          </a>{' '}
          with any privacy question or request.
        </p>
      </section>
    </LegalPageLayout>
  );
}
