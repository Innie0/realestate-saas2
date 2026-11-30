// Data deletion instructions — linked from the Privacy Policy and given to
// Meta as the app's "Data Deletion Instructions URL"

import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPageLayout from '@/components/layout/LegalPageLayout';
import { SUPPORT_EMAIL } from '@/lib/support-email';
import { createAdminClient } from '@/lib/supabase-admin';

export const metadata: Metadata = {
  title: 'Data Deletion',
  description: 'How to delete your Oikaro account and data, or ask us to remove property information about you.',
  robots: { index: true, follow: true },
};

const h2 = 'font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4';
const p = 'text-mkt-secondary leading-relaxed mb-4';
const ol = 'list-decimal list-inside text-mkt-secondary space-y-2 mb-4';
const link = 'text-mkt-secondary hover:text-mkt-foreground underline';

/** Status of a deletion request Meta sent us — the link Meta gives the person includes ?code=. */
async function getRequestStatus(code: string) {
  if (!/^[a-f0-9]{8,64}$/i.test(code)) return null;
  try {
    const { data } = await createAdminClient()
      .from('meta_data_deletion_requests')
      .select('status, created_at, completed_at')
      .eq('confirmation_code', code)
      .maybeSingle();
    return data;
  } catch {
    return null;
  }
}

function formatDate(value: string | null | undefined) {
  return value ? new Date(value).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : '';
}

export default async function DataDeletionPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const { code } = await searchParams;
  const request = code ? await getRequestStatus(code) : null;

  return (
    <LegalPageLayout title="Data Deletion" updated="November 29, 2026">
      {code ? (
        <section className="mb-8">
          <div className="legal-callout">
            <p>
              <strong>Confirmation code:</strong> {code}
            </p>
            {request ? (
              <p>
                <strong>Status:</strong>{' '}
                {request.status === 'completed'
                  ? `Completed on ${formatDate(request.completed_at)}. The data Oikaro received from Facebook for this account has been deleted.`
                  : `Received on ${formatDate(request.created_at)} and in progress. It will be completed within 30 days.`}
              </p>
            ) : (
              <p>
                <strong>Status:</strong> We couldn&apos;t find a request with this code. If you think this is a mistake,
                email {SUPPORT_EMAIL}.
              </p>
            )}
          </div>
        </section>
      ) : null}

      <section className="mb-8">
        <p className={p}>
          Oikaro is owned and operated by GreatRock LLC. You can delete your account and data at any time. Here is how.
        </p>
      </section>

      <section className="mb-8">
        <h2 className={h2}>Delete your Oikaro account</h2>
        <ol className={ol}>
          <li>
            Sign in and open <strong>Plan &amp; Credits</strong> from the sidebar.
          </li>
          <li>
            Scroll to <strong>Danger zone</strong>, click <strong>Delete account</strong>, type <strong>DELETE</strong>{' '}
            to confirm, and confirm the deletion.
          </li>
        </ol>
        <p className={p}>
          This cancels any active subscription and permanently deletes your account, your saved search results and your
          credit history right away. Unused credits are forfeited. We keep only billing records we are required to keep by
          law. Recent searches saved in your browser stay on your device until you clear your browser data.
        </p>
        <p className={p}>
          Can&apos;t sign in? Email <a href={`mailto:${SUPPORT_EMAIL}`} className={link}>{SUPPORT_EMAIL}</a> from the
          email address on your account with the subject <strong>&quot;Delete my account&quot;</strong>, and we will
          delete it within 30 days and confirm by email.
        </p>
      </section>

      <section className="mb-8">
        <h2 className={h2}>Remove Google sign-in</h2>
        <p className={p}>
          If you signed in with Google, you can also remove Oikaro&apos;s access at{' '}
          <a href="https://myaccount.google.com/connections" target="_blank" rel="noopener noreferrer" className={link}>
            myaccount.google.com/connections
          </a>
          . Oikaro only receives your name, email and profile picture from Google.
        </p>
      </section>

      <section className="mb-8">
        <h2 className={h2}>Facebook &amp; Instagram</h2>
        <p className={p}>
          Oikaro no longer connects to Facebook or Instagram accounts. If you connected one in the past and want any data
          we received from Meta deleted, email{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} className={link}>{SUPPORT_EMAIL}</a> with the subject{' '}
          <strong>&quot;Meta data deletion&quot;</strong>. We will delete it within 30 days and confirm. You can also remove
          Oikaro under <strong>Settings &amp; privacy → Settings → Business integrations</strong> in Facebook.
        </p>
      </section>

      <section className="mb-8">
        <h2 className={h2}>Your information as a property owner</h2>
        <p className={p}>
          If your name or contact information appeared in an Oikaro property search and you want it removed from our
          systems, email <a href={`mailto:${SUPPORT_EMAIL}`} className={link}>{SUPPORT_EMAIL}</a> with the property
          address. We will remove any copies we hold and tell you how to opt out with the data providers it came from. See
          our <Link href="/privacy" className={link}>Privacy Policy</Link> for details.
        </p>
      </section>
    </LegalPageLayout>
  );
}
