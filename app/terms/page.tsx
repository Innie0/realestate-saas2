// Terms of Service for the relaunched Oikaro (property research + CMA only)

import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPageLayout from '@/components/layout/LegalPageLayout';
import { SUPPORT_EMAIL } from '@/lib/support-email';
import {
  CREDIT_PACK_PRICE,
  CREDIT_PACK_SIZE,
  MONEY_BACK_DAYS,
  MONTHLY_RESEARCH_CREDITS,
  PLAN_PRICES,
} from '@/lib/pricing';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The terms that apply when you use Oikaro.',
  robots: { index: true, follow: true },
};

const h2 = 'font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4';
const h3 = 'font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6';
const p = 'text-mkt-secondary leading-relaxed mb-4';
const ul = 'list-disc list-inside text-mkt-secondary space-y-2 mb-4';
const section = 'mb-8';
const link = 'text-mkt-secondary hover:text-mkt-foreground underline';

export default function TermsPage() {
  return (
    <LegalPageLayout title="Terms of Service" updated="November 29, 2026">
      <section className={section}>
        <h2 className={h2}>Agreement to Terms</h2>
        <p className={p}>
          Oikaro is owned and operated by GreatRock LLC (&quot;Oikaro,&quot; &quot;we,&quot; &quot;us,&quot; or
          &quot;our&quot;). By creating an account or using Oikaro (the &quot;Service&quot;), you agree to these Terms of
          Service (&quot;Terms&quot;) and our <Link href="/privacy" className={link}>Privacy Policy</Link>. If you do not
          agree, do not use the Service.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>What Oikaro Does</h2>
        <p className={p}>Oikaro is a property research tool for real estate professionals. With it you can:</p>
        <ul className={ul}>
          <li>
            <strong>Look up a property&apos;s owner</strong> — search an address to see the owner of record and contact
            information (phone numbers and email addresses) found through skip tracing, along with property details, tax
            and sale history
          </li>
          <li>
            <strong>Run a CMA</strong> — pull comparable sales near an address, view them on a map, and get a suggested
            price range and a report
          </li>
        </ul>
        <p className={p}>
          Results come from third-party data providers and public records. See &quot;Property Data&quot; below for what
          that means for accuracy and how you may use it.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>Your Account</h2>
        <h3 className={h3}>Eligibility</h3>
        <p className={p}>
          You must be at least 18 years old and able to form a binding contract to use the Service. The Service is
          intended for business use by real estate professionals and others with a legitimate business need for property
          information.
        </p>
        <h3 className={h3}>Account Security</h3>
        <ul className={ul}>
          <li>Give accurate information when you sign up and keep it current</li>
          <li>Keep your login secure; you are responsible for activity under your account</li>
          <li>Do not share your account or let others use your credits</li>
          <li>Tell us right away at {SUPPORT_EMAIL} if you think your account has been compromised</li>
        </ul>
      </section>

      <section className={section}>
        <h2 className={h2}>Plans, Credits and Payment</h2>
        <h3 className={h3}>Subscription</h3>
        <p className={p}>
          Access to the Service requires a paid subscription, billed either monthly (currently $
          {PLAN_PRICES.starter.monthly}/month) or yearly (currently ${PLAN_PRICES.starter.annual}/year). Current prices
          are shown on our <Link href="/pricing" className={link}>pricing page</Link> before you subscribe. Payments are
          processed by Stripe.
        </p>
        <h3 className={h3}>Research Credits</h3>
        <ul className={ul}>
          <li>
            Your plan includes {MONTHLY_RESEARCH_CREDITS} research credits each calendar month, on both monthly and yearly
            billing
          </li>
          <li>One credit is used for one owner lookup or one CMA report</li>
          <li>Unused monthly credits do not roll over to the next month</li>
          <li>
            You can buy extra credits ({CREDIT_PACK_SIZE} for ${CREDIT_PACK_PRICE}) while you have an active
            subscription. Purchased credits do not expire while your account remains open, but they cannot be used
            without an active subscription and have no cash value
          </li>
          <li>
            Viewing a result you already ran again within its saved period (typically 7 days) does not use another
            credit; refreshing it with live data does
          </li>
        </ul>
        <h3 className={h3}>{MONEY_BACK_DAYS}-Day Money-Back Guarantee</h3>
        <p className={p}>
          There is no free trial. You are charged when you subscribe. If you are not satisfied, email {SUPPORT_EMAIL}{' '}
          within {MONEY_BACK_DAYS} days of your first subscription payment and we will refund that payment in full and
          cancel your subscription. This applies to your first subscription payment only (monthly or yearly), once per
          customer, and does not cover renewals or extra credit packs.
        </p>
        <h3 className={h3}>Billing and Renewal</h3>
        <ul className={ul}>
          <li>
            Your subscription renews automatically at the end of each billing period (monthly or yearly) until you
            cancel
          </li>
          <li>You authorize us to charge your payment method on file for each renewal</li>
          <li>If a payment fails, we may suspend access until it is resolved</li>
          <li>All prices are in US dollars and exclude any applicable taxes, which you are responsible for</li>
        </ul>
        <h3 className={h3}>Refunds</h3>
        <p className={p}>
          Apart from the money-back guarantee above, payments are non-refundable, except where required by law, in the
          case of a billing error, or at our discretion. To ask about a refund, email {SUPPORT_EMAIL}.
        </p>
        <h3 className={h3}>Cancellation</h3>
        <p className={p}>
          You can cancel anytime from the Plan &amp; Credits page in your account. You keep access until the end of the
          period you have paid for, and you will not be charged again. We do not give partial refunds for the remainder
          of a billing period.
        </p>
        <h3 className={h3}>Price Changes</h3>
        <p className={p}>
          We may change prices. We will email you at least 30 days before a price change affects your subscription, and
          it will apply from your next renewal. You can cancel before then if you do not want to continue.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>Property Data</h2>
        <h3 className={h3}>Where It Comes From</h3>
        <p className={p}>
          Property details, owner information, contact information, listings and comparable sales come from third-party
          providers (including Rentcast and BatchData) that compile county public records and other sources. To run a
          search, the address you enter is sent to these providers. Suggested price ranges in CMA reports may be
          prepared with the help of an AI model.
        </p>
        <h3 className={h3}>Accuracy</h3>
        <p className={p}>
          <strong>Results can be wrong, incomplete or out of date.</strong> Phone numbers and emails may belong to
          someone else or no longer work, ownership may have changed, and a property&apos;s listing status may not be
          current. CMA price ranges are estimates, not appraisals. We do not guarantee any result, and a search that
          returns incomplete or incorrect information still uses a credit.
        </p>
        <h3 className={h3}>How You May Use It</h3>
        <p className={p}>You agree to:</p>
        <ul className={ul}>
          <li>Verify important information independently before relying on it</li>
          <li>Use results only for lawful business purposes, such as real estate prospecting and pricing</li>
          <li>
            Follow all laws that apply when you contact people found through the Service, including the Telephone
            Consumer Protection Act (TCPA), the National Do Not Call Registry and state do-not-call rules, the CAN-SPAM
            Act, and state privacy and telemarketing laws. You are responsible for checking numbers against do-not-call
            lists before calling or texting
          </li>
          <li>
            Not use the Service to make decisions about anyone&apos;s eligibility for credit, insurance, employment,
            housing or tenancy, or for any other purpose covered by the Fair Credit Reporting Act. Oikaro is not a
            consumer reporting agency
          </li>
          <li>Not use results to harass, stalk, threaten or harm anyone</li>
          <li>
            Not resell, republish or bulk-export results, or use them to build a competing database or service
          </li>
        </ul>
      </section>

      <section className={section}>
        <h2 className={h2}>Acceptable Use</h2>
        <p className={p}>You agree not to:</p>
        <ul className={ul}>
          <li>Break any law or anyone else&apos;s rights while using the Service</li>
          <li>Use bots, scripts or scrapers to run searches or copy data from the Service</li>
          <li>Try to get around credit limits, access controls or security</li>
          <li>Reverse engineer, copy or create derivative works from the Service</li>
          <li>Interfere with the Service or its infrastructure</li>
          <li>Create multiple accounts to claim the money-back guarantee more than once</li>
        </ul>
      </section>

      <section className={section}>
        <h2 className={h2}>Feedback</h2>
        <p className={p}>
          If you send us feedback or suggestions, we may use them to improve the Service without any obligation to you.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>Intellectual Property</h2>
        <p className={p}>
          The Service, including its design, code and branding, is owned by GreatRock LLC and protected by intellectual
          property laws. We give you a limited, non-transferable right to use the Service under these Terms while your
          subscription is active. Underlying property data remains subject to the rights of its providers.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>Third-Party Services</h2>
        <p className={p}>
          The Service relies on third parties, including Stripe (payments), Google (sign-in), Rentcast and BatchData
          (property and contact data), OpenAI (CMA analysis), Mapbox (maps and address search), Supabase and Vercel
          (hosting) and Resend (email). We are not responsible for their services, and their availability can affect
          ours. See our <Link href="/privacy" className={link}>Privacy Policy</Link> for what is shared with them.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>Disclaimers</h2>
        <p className={p}>
          THE SERVICE AND ALL RESULTS ARE PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE,&quot; WITHOUT WARRANTIES OF
          ANY KIND, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF ACCURACY, MERCHANTABILITY, FITNESS FOR A PARTICULAR
          PURPOSE AND NON-INFRINGEMENT. We do not guarantee that the Service will be uninterrupted or error-free.
        </p>
        <p className={p}>
          Oikaro is a research tool. It does not provide legal, financial, appraisal or other professional advice.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>Limitation of Liability</h2>
        <p className={p}>
          TO THE FULLEST EXTENT PERMITTED BY LAW, OIKARO AND GREATROCK LLC WILL NOT BE LIABLE FOR ANY INDIRECT,
          INCIDENTAL, SPECIAL, CONSEQUENTIAL OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS, REVENUE, DATA OR BUSINESS,
          ARISING FROM YOUR USE OF THE SERVICE OR ANY RESULT IT PROVIDES.
        </p>
        <p className={p}>
          OUR TOTAL LIABILITY FOR ALL CLAIMS RELATING TO THE SERVICE WILL NOT EXCEED THE AMOUNT YOU PAID US IN THE 12
          MONTHS BEFORE THE CLAIM.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>Indemnification</h2>
        <p className={p}>
          You agree to defend and indemnify Oikaro and GreatRock LLC against claims, damages and costs (including
          reasonable legal fees) arising from your use of the Service, your use of any results (including how you
          contact people), or your violation of these Terms or any law.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>Suspension and Termination</h2>
        <p className={p}>
          You can stop using the Service and delete your account at any time from the Plan &amp; Credits page. We may
          suspend or close your account if you break these Terms, misuse property data, fail to pay, or if we need to
          protect the Service or others. When your account is closed, your right to use the Service ends, unused credits
          are forfeited, and we handle your data as described in our Privacy Policy. Sections that by their nature
          should continue (such as Property Data, Disclaimers, Limitation of Liability and Indemnification) survive.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>Changes to the Service or These Terms</h2>
        <p className={p}>
          We may update the Service and these Terms. If we make a material change to these Terms, we will update the date
          above and, where appropriate, notify you by email. Continuing to use the Service after a change takes effect
          means you accept it.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>Governing Law and Disputes</h2>
        <p className={p}>
          These Terms are governed by the laws of the State of California, without regard to its conflict-of-law rules.
          If you have a dispute with us, please contact us first at {SUPPORT_EMAIL} so we can try to resolve it
          informally. If we cannot, the dispute will be brought in the state or federal courts located in Tulare County,
          California, and both parties consent to their jurisdiction. Either party may bring a qualifying claim in small
          claims court.
        </p>
      </section>

      <section className={section}>
        <h2 className={h2}>General</h2>
        <ul className={ul}>
          <li>These Terms and our Privacy Policy are the entire agreement between you and us about the Service</li>
          <li>If any part of these Terms is unenforceable, the rest stays in effect</li>
          <li>Not enforcing a provision is not a waiver of it</li>
          <li>
            You may not transfer your account or these Terms without our written consent; we may assign them, for
            example as part of a sale of the business
          </li>
        </ul>
      </section>

      <section className={section}>
        <h2 className={h2}>Contact</h2>
        <p className={p}>
          Questions about these Terms? Email{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} className={link}>
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}
