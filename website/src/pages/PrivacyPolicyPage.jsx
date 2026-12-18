import React from 'react';
import SEOHead from '../components/SEOHead';

const sections = [
  {
    title: 'Information we collect',
    content: (
      <>
        <p>We collect information you choose to provide when you contact us, request a consultation, or apply for a role. This may include your name, email address, phone number, company, project requirements and messages. Job applicants may also provide their experience, portfolio or profile links, and a resume.</p>
        <p>Like most websites, our hosting and infrastructure providers may process basic technical information needed to deliver and protect the site, such as IP address, browser and device details, pages requested, and request timestamps.</p>
      </>
    ),
  },
  {
    title: 'How we use information',
    content: <p>We use information to respond to enquiries, assess job applications, communicate with you, operate and secure our website, maintain our records, and meet legal obligations. We do not sell personal information.</p>,
  },
  {
    title: 'Meta products and account data',
    content: (
      <>
        <p>The public website does not currently use Facebook Login, a Meta Pixel, or a Meta SDK. If you choose to use a Sarvon Tech feature that connects with a Meta product, we will receive only the information you authorize or that is needed to provide that feature. Depending on the feature, this may include a Meta account identifier, basic profile details, or information you submit through that feature.</p>
        <p>We use such information only to provide, maintain, and support the feature you requested, and handle it as described in this policy. We do not sell Meta user data or use it for purposes unrelated to the feature without appropriate notice and, where required, your permission.</p>
        <p>You can disconnect an integration in the relevant Meta account settings. You can also ask us to delete information obtained through a Meta integration by emailing <a href="mailto:info@sarvontech.in?subject=Meta%20data%20deletion%20request" className="text-[var(--color-brand)] underline underline-offset-4">info@sarvontech.in</a> with the subject “Meta data deletion request” and enough detail for us to identify the integration or account. We will verify the request where appropriate and delete the data unless we must retain it by law. We will confirm completion or explain any applicable retention requirement.
        </p>
      </>
    ),
  },
  {
    title: 'Service providers and sharing',
    content: <p>We may share information with service providers that help us host the website, store submissions, or provide requested services. For example, website form and application data may be processed using Supabase infrastructure. Providers may process data only to perform services for us and are expected to protect it. We may also disclose information when required by law or to protect our rights, users, and services.</p>,
  },
  {
    title: 'Retention and security',
    content: <p>We retain personal information only for as long as reasonably needed for the purposes described above, including responding to you, considering an application, keeping appropriate business records, resolving disputes, and meeting legal requirements. Retention periods depend on the type of information and the reason it was collected. We use reasonable safeguards to protect information, but no internet transmission or storage system can be guaranteed to be completely secure.</p>,
  },
  {
    title: 'Your choices and requests',
    content: <p>You may ask us to access, correct, or delete personal information you provided, or withdraw consent where processing is based on consent. Contact us using the details below. We may need to verify your identity and may retain information where required or permitted by law.</p>,
  },
  {
    title: 'Cookies and third-party sites',
    content: <p>Our site may use essential browser storage or similar technologies needed for site functionality and preferences. We do not currently use a Meta Pixel on the public website. Links to third-party websites or services are governed by their own privacy policies; we are not responsible for their practices.</p>,
  },
  {
    title: 'Children’s privacy',
    content: <p>Our website and services are intended for businesses and adults. We do not knowingly collect personal information directly from children through this website. If you believe a child has provided us information, please contact us so we can review and address the request.</p>,
  },
  {
    title: 'Changes and contact',
    content: (
      <>
        <p>We may update this policy when our practices or legal requirements change. The “Last updated” date at the top shows when this page was most recently revised.</p>
        <p>For privacy questions or requests, contact Sarvon Tech at <a href="mailto:info@sarvontech.in" className="text-[var(--color-brand)] underline underline-offset-4">info@sarvontech.in</a>.</p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-28 pb-20 bg-[var(--color-bg-primary)] transition-colors duration-200">
      <SEOHead
        title="Privacy Policy"
        description="Learn how Sarvon Tech collects, uses, stores, and protects personal information, including data requests related to Meta products."
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-12">
          <span className="text-xs font-mono text-[var(--color-brand)] uppercase tracking-widest">LEGAL</span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-[var(--color-text-primary)] tracking-tight">Privacy Policy</h1>
          <p className="mt-4 text-sm text-[var(--color-text-muted)]">Last updated: December 18, 2026</p>
          <p className="mt-6 text-[var(--color-text-secondary)] leading-relaxed">This policy explains how Sarvon Tech handles information when you visit our website, contact us, submit a consultation request, or apply for a job.</p>
        </header>

        <div className="space-y-8">
          {sections.map(({ title, content }) => (
            <section key={title} className="glass-card p-6 sm:p-8 rounded-2xl border border-[var(--color-border)]">
              <h2 className="text-xl font-bold text-[var(--color-text-primary)]">{title}</h2>
              <div className="mt-4 space-y-4 text-sm text-[var(--color-text-secondary)] leading-relaxed">{content}</div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
