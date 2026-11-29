// Terms of Service page
// Legal document outlining service terms and conditions

import type { Metadata } from 'next';
import LegalPageLayout from '@/components/layout/LegalPageLayout';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Read the terms and conditions for using Oikaro, the AI-powered real estate tools platform.',
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <LegalPageLayout title="Terms of Service" updated="October 28, 2026">
            <section className="mb-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4">Agreement to Terms</h2>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                Oikaro is owned and operated by GreatRock LLC. By accessing or using Oikaro ("Service", "Platform", "we", "us", or "our"), you agree to be bound by these Terms of Service ("Terms"). If you disagree with any part of these terms, you may not access the Service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4">Description of Service</h2>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                Oikaro is a SaaS platform designed for real estate professionals, providing tools for:
              </p>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>Property and transaction management, including per-transaction document storage</li>
                <li>Client relationship management (CRM) and a separate Leads inbox</li>
                <li>Public lead capture forms, QR codes, and open house digital sign-in</li>
                <li>Optional public agent profile pages and lead capture forms</li>
                <li>Automated lead follow-up emails and SMS lead alerts (when enabled)</li>
                <li>Calendar integration and scheduling (Google Calendar; Outlook where available)</li>
                <li>AI-powered conversational assistant with conversation memory</li>
                <li>AI-powered content generation and document analysis (including PDFs)</li>
                <li>Image analysis for property listings and documents</li>
                <li>Property Research — search addresses for owner information, contact details, comparable sales (CMA), and listing data from third-party providers</li>
                <li>Advertising tools to create and manage your own Google Search and Facebook &amp; Instagram ads from connected ad accounts</li>
                <li>Automated reminders and notifications</li>
                <li>In-app feedback submission to help us improve the Service</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4">Account Registration</h2>
              
              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Eligibility</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                You must be at least 18 years old and legally able to enter into contracts to use our Service. By creating an account, you represent that you meet these requirements.
              </p>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Account Security</h3>
              <p className="text-mkt-secondary leading-relaxed mb-2">You are responsible for:</p>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>Maintaining the confidentiality of your account credentials</li>
                <li>All activities that occur under your account</li>
                <li>Notifying us immediately of any unauthorized access</li>
                <li>Ensuring your account information is accurate and up-to-date</li>
              </ul>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Account Termination</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                We reserve the right to suspend or terminate your account if you violate these Terms or engage in conduct we deem harmful to the Service or other users.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4">Acceptable Use</h2>
              
              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">You Agree To:</h3>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>Use the Service only for lawful purposes</li>
                <li>Comply with all applicable laws and regulations</li>
                <li>Respect the intellectual property rights of others</li>
                <li>Maintain professional conduct when using the platform</li>
              </ul>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">You Agree NOT To:</h3>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>Use the Service for any illegal or unauthorized purpose</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with or disrupt the Service or servers</li>
                <li>Upload malicious code, viruses, or harmful software</li>
                <li>Scrape, crawl, or spider the Service without permission</li>
                <li>Impersonate another person or entity</li>
                <li>Harass, abuse, or harm other users</li>
                <li>Share your account with others</li>
                <li>Use the Service to spam or send unsolicited messages</li>
                <li>Collect lead information without complying with applicable privacy, email, and telemarketing laws</li>
                <li>Publish false, misleading, or non-compliant content on your public agent profile</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4">Lead Capture, Open Houses & Public Profiles</h2>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                If you use lead capture forms, open house sign-in links, or public agent profiles, you agree that:
              </p>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>You are responsible for the lawful collection and use of prospect information submitted through your links</li>
                <li>You will provide appropriate privacy notice to individuals who submit their information</li>
                <li>You will comply with the CAN-SPAM Act, TCPA, state telemarketing laws, and Do Not Call rules when contacting leads</li>
                <li>Automated follow-up emails are sent only when you enable that feature; you may disable it or cancel sequences for individual leads</li>
                <li>SMS alerts notify you of new leads; they are not a substitute for obtaining proper consent before you contact prospects</li>
                <li>Public profile content you publish is your responsibility and must comply with fair housing and advertising laws</li>
                <li>We may disable public links if they are abused, generate spam, or violate these Terms</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4">Transaction Documents</h2>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                You may upload documents (PDF, Word, and image files) to individual transactions for your own record-keeping. You agree that:
              </p>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>You have the right to upload and store the documents you submit</li>
                <li>Document storage is provided as a convenience tool, not as a legal document management or e-signature service</li>
                <li>You are responsible for maintaining independent copies of important legal documents</li>
                <li>We are not responsible for reviewing, validating, or enforcing the contents of uploaded documents</li>
                <li>Documents may contain sensitive personal or financial information; protect your account credentials accordingly</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4">Feedback Submissions</h2>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                You may submit feedback, bug reports, or feature requests through the in-app feedback widget or feedback forms. By submitting feedback:
              </p>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>You grant us a perpetual, royalty-free license to use your feedback to improve the Service</li>
                <li>You acknowledge that submitted feedback is not confidential and we are under no obligation to act on it</li>
                <li>Feedback is stored in our database as described in our Privacy Policy</li>
                <li>You agree not to submit feedback containing personal data of third parties, defamatory content, or anything that violates these Terms</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4">User Content</h2>
              
              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Your Content</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                You retain all rights to content you upload, create, or store on the Service ("User Content"), including property projects, client and lead information, transaction documents, public profile content, and all messages sent to our AI Assistant.
              </p>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">License to Us</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                By uploading User Content, you grant us a limited, non-exclusive license to store, process, and display your content solely for the purpose of providing the Service to you.
              </p>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Your Responsibilities</h3>
              <p className="text-mkt-secondary leading-relaxed mb-2">You are solely responsible for:</p>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>The accuracy and legality of your User Content</li>
                <li>Ensuring you have rights to upload the content</li>
                <li>Complying with fair housing laws and regulations</li>
                <li>Maintaining backups of important data</li>
              </ul>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Content Removal</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                We reserve the right to remove User Content that violates these Terms, applicable laws, or our policies, without prior notice.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4">Third-Party Integrations</h2>
              
              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Google Calendar & Microsoft Outlook</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                When you connect your Google Calendar or Microsoft Outlook calendar, you authorize us to access and modify your calendar events as described in our Privacy Policy. You can disconnect these integrations and revoke access at any time from your account settings.
              </p>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Advertising Accounts (Google Ads and Meta)</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                When you connect a Google Ads or Meta (Facebook &amp; Instagram) ad account, you authorize us to view your ad accounts and their results, and to create, pause, resume, and end campaigns when you ask us to, as described in our Privacy Policy. You can disconnect either account at any time from the Ads page or from your Google or Facebook settings.
              </p>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                Ads run in your own ad account and are billed to you directly by Google or Meta. You are responsible for your ad spend, your budgets, and the content of your ads, including following Google&apos;s and Meta&apos;s advertising policies and applicable law such as fair housing rules. Oikaro provides suggestions and wording checks, but it does not guarantee results, approval of any ad, or any number of leads.
              </p>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Payment Processing</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                Payment processing is handled by Stripe, a third-party payment processor. Your use of Stripe's services is subject to Stripe's Terms of Service and Privacy Policy. We do not store your full credit card information.
              </p>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Property Data Services</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                Property Research, Property Lookup, and Market Analysis / CMA features use Rentcast (county property records and MLS listings) and BatchData (skip tracing for contact information). When you perform a property search, the address you enter is sent to these third-party services to retrieve results. Results may be cached in your account for a limited time to improve performance. Your use of these features is subject to the terms and availability of these third-party providers.
              </p>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Email & SMS Delivery</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                Automated lead follow-up emails are delivered through Resend. SMS lead alerts are delivered through Twilio. Your use of these features is subject to Resend's and Twilio's respective terms and policies. You are responsible for ensuring your use of automated communications complies with applicable law.
              </p>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Third-Party Services</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                Our Service integrates with third-party services including Supabase (database and authentication), OpenAI (AI features), Stripe (payments), Google (calendar, authentication, and Google Ads), Meta (Facebook and Instagram ads, and the Meta Pixel on our website), Microsoft (calendar), Rentcast (property records and listings), BatchData (skip tracing), Resend (email delivery), and Twilio (SMS notifications). Your use of these services is subject to their respective terms and conditions. We are not responsible for third-party services or their availability.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4">AI-Generated Content</h2>
              
              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">AI Tools and Conversation Memory</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                We provide AI-powered tools (powered by OpenAI GPT-4) to help generate property descriptions, analyze images and documents, and assist with various real estate tasks through our conversational AI Assistant. Our AI Assistant maintains conversation history, meaning all messages you send and all responses generated are stored in our database and sent to OpenAI to provide contextually relevant assistance across multiple conversations. The AI automatically generates descriptive titles for your conversations based on your first message. While we strive for accuracy, AI-generated content may contain errors or inaccuracies.
              </p>
              
              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Conversation Data</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                When you use the AI Assistant feature:
              </p>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>All conversations and messages are stored indefinitely in our database</li>
                <li>Images and PDF documents you attach to conversations are stored and analyzed</li>
                <li>Your full conversation history is sent to OpenAI to maintain context</li>
                <li>You can view, manage, pin, rename, and delete conversations at any time</li>
                <li>Deleting a conversation permanently removes it from our database</li>
                <li>Deleted conversations are removed from your account but may remain in backups for a limited time</li>
              </ul>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">No Financial or Legal Advice</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                <strong className="!text-mkt-tag-amber-text">IMPORTANT:</strong> AI-generated responses are for informational purposes only and do not constitute financial, legal, investment, or professional advice. Our AI is explicitly instructed not to provide financial guidance. You should:
              </p>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>Consult licensed financial advisors for financial decisions</li>
                <li>Consult qualified attorneys for legal matters</li>
                <li>Verify all AI-generated information independently</li>
                <li>Not rely solely on AI for important business decisions</li>
              </ul>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Your Responsibility</h3>
              <p className="text-mkt-secondary leading-relaxed mb-2">You agree to:</p>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>Review all AI-generated content before use</li>
                <li>Verify accuracy of descriptions and information</li>
                <li>Take full responsibility for content you publish or share</li>
                <li>Not use AI-generated content as professional advice</li>
                <li>Ensure AI-generated property descriptions comply with fair housing laws</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4">Fees and Payment</h2>
              
              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Subscription Plans</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                Access to the Service requires a paid monthly subscription. Subscription fees, features included, billing cycles, and payment terms are clearly displayed on our pricing page before you subscribe. All payments are processed securely through Stripe.
              </p>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">7-Day Money-Back Guarantee</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                There is no free trial. Your first month is charged when you subscribe. If you are not satisfied, email support@oikaro.com within 7 days of your first subscription payment and we will refund that payment in full and cancel your subscription. This guarantee applies to your first subscription payment only, once per customer, and does not cover renewal payments or extra credit packs.
              </p>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Billing</h3>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>Subscriptions automatically renew on a monthly basis unless cancelled</li>
                <li>You authorize us to charge your payment method on file</li>
                <li>You are responsible for keeping your payment information current</li>
                <li>Failed payments may result in service suspension</li>
                <li>All fees are in USD unless otherwise stated</li>
              </ul>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Refunds</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                Apart from the 7-day money-back guarantee above, subscription fees and extra credit packs are non-refundable except:
              </p>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>If required by applicable law</li>
                <li>In cases of billing errors or technical issues preventing service access</li>
                <li>At our sole discretion on a case-by-case basis</li>
              </ul>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                To request a refund, contact support@oikaro.com with details of your concern.
              </p>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Price Changes</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                We reserve the right to change our pricing at any time. Price changes will be communicated to you at least 30 days in advance via email. Continued use of the Service after a price change constitutes acceptance of the new pricing.
              </p>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Cancellation</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                You may cancel your subscription at any time from your account settings. Upon cancellation:
              </p>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>You'll retain access until the end of your current billing period</li>
                <li>No refunds will be provided for the remaining subscription period</li>
                <li>Your data will be retained according to our Privacy Policy</li>
                <li>You can reactivate your subscription at any time</li>
              </ul>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Taxes</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                All fees are exclusive of applicable taxes (sales tax, VAT, GST, etc.), which you are responsible for paying. We will add applicable taxes to your invoice where required by law.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4">Intellectual Property</h2>
              
              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Our Rights</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                The Service, including its design, code, features, and branding (excluding User Content), is owned by GreatRock LLC and protected by copyright, trademark, and other intellectual property laws.
              </p>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Restrictions</h3>
              <p className="text-mkt-secondary leading-relaxed mb-2">You may not:</p>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>Copy, modify, or reverse engineer the Service</li>
                <li>Create derivative works based on the Service</li>
                <li>Remove or alter any proprietary notices</li>
                <li>Use our trademarks without permission</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4">Disclaimers</h2>
              
              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">"As Is" Service</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.
              </p>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">No Guarantees</h3>
              <p className="text-mkt-secondary leading-relaxed mb-2">We do not guarantee that:</p>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>The Service will be uninterrupted or error-free</li>
                <li>All data will be preserved or backed up</li>
                <li>The Service will meet your specific requirements</li>
                <li>AI-generated content will be accurate or complete</li>
              </ul>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Property Research Data Accuracy</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                <strong className="!text-mkt-tag-amber-text">IMPORTANT:</strong> Property research results — including owner names, phone numbers, email addresses, occupancy status, comparable sales, listing data, and property details — are sourced from county public records and third-party databases. This information may be inaccurate, incomplete, or outdated. Oikaro does not guarantee the accuracy of any property research result. You agree to:
              </p>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>Independently verify all property research information before use</li>
                <li>Use property research data only for lawful purposes</li>
                <li>Comply with all applicable laws when contacting individuals found through the feature, including the TCPA, CAN-SPAM Act, and Do Not Call regulations</li>
                <li>Not use the feature to harass, stalk, or harm any individual</li>
                <li>Not hold Oikaro liable for decisions made based on inaccurate research data</li>
              </ul>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Professional Advice</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                Our Service is a tool to assist real estate professionals. It does not constitute legal, financial, or professional advice. Consult with qualified professionals for important decisions.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4">Limitation of Liability</h2>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                TO THE MAXIMUM EXTENT PERMITTED BY LAW, OIKARO SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS, REVENUE, DATA, OR USE, ARISING OUT OF OR RELATED TO YOUR USE OF THE SERVICE.
              </p>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                OUR TOTAL LIABILITY TO YOU FOR ALL CLAIMS SHALL NOT EXCEED THE AMOUNT YOU PAID US IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4">Indemnification</h2>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                You agree to indemnify, defend, and hold harmless Oikaro, its officers, directors, employees, and agents from any claims, damages, losses, or expenses (including legal fees) arising from:
              </p>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>Your use of the Service</li>
                <li>Your User Content</li>
                <li>Your violation of these Terms</li>
                <li>Your violation of any laws or third-party rights</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4">Data Security and Backups</h2>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                While we implement security measures to protect your data, no system is completely secure. You acknowledge that:
              </p>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>You use the Service at your own risk</li>
                <li>You should maintain independent backups of important data</li>
                <li>We are not responsible for data loss due to system failures, security breaches, or other causes</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4">Service Modifications</h2>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                We reserve the right to:
              </p>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>Modify, suspend, or discontinue the Service or any features</li>
                <li>Update these Terms at any time</li>
                <li>Change pricing or subscription plans</li>
                <li>Limit access to certain features</li>
              </ul>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                We will provide reasonable notice of material changes when possible.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4">Termination</h2>
              
              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">By You</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                You may terminate your account at any time by contacting us or using the account deletion feature.
              </p>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">By Us</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                We may terminate or suspend your account immediately, without notice, for:
              </p>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>Violation of these Terms</li>
                <li>Fraudulent or illegal activity</li>
                <li>Non-payment of fees</li>
                <li>Extended inactivity</li>
                <li>Any reason we deem necessary to protect the Service or other users</li>
              </ul>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Effect of Termination</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                Upon termination, your right to use the Service ceases immediately. We may delete your data in accordance with our Privacy Policy. Provisions of these Terms that should survive termination will remain in effect.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4">Dispute Resolution</h2>
              
              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Governing Law</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                These Terms shall be governed by and construed in accordance with the laws of [Your State/Country], without regard to conflict of law provisions.
              </p>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Dispute Resolution Process</h3>
              <p className="text-mkt-secondary leading-relaxed mb-2">In the event of a dispute:</p>
              <ul className="list-disc list-inside text-mkt-secondary space-y-2 mb-4">
                <li>First, contact us to resolve the issue informally</li>
                <li>If unresolved, disputes may be subject to binding arbitration</li>
                <li>You waive the right to participate in class action lawsuits</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4">General Provisions</h2>
              
              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Entire Agreement</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                These Terms, along with our Privacy Policy, constitute the entire agreement between you and Oikaro regarding the Service.
              </p>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Severability</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                If any provision of these Terms is found to be unenforceable, the remaining provisions will remain in full effect.
              </p>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Waiver</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                Our failure to enforce any right or provision of these Terms will not constitute a waiver of that right or provision.
              </p>

              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-mkt-foreground mb-3 mt-6">Assignment</h3>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                You may not assign or transfer these Terms without our written consent. We may assign our rights and obligations without restriction.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-mkt-foreground mb-4">Contact Information</h2>
              <p className="text-mkt-secondary leading-relaxed mb-4">
                If you have questions about these Terms, please contact us:
              </p>
              <div className="legal-callout">
                <p><strong>Email:</strong> support@oikaro.com</p>
              </div>
            </section>

            <p className="legal-note">
              By using Oikaro, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
            </p>
    </LegalPageLayout>
  );
}
