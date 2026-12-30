import { Link } from 'react-router-dom';
import LegalLayout from '../components/LegalLayout';
import Footer from '../components/Footer';
import { CODSYNC_LINKS } from '../data/siteData';

const TERMS_TOC = [
  { id: 'acceptance', label: '1. Acceptance of Terms' },
  { id: 'accounts', label: '2. Accounts & Verification' },
  { id: 'acceptable-use', label: '3. Acceptable Use' },
  { id: 'third-party', label: '4. Third-Party Platforms' },
  { id: 'availability', label: '5. Service Availability' },
  { id: 'termination', label: '6. Termination' },
  { id: 'changes', label: '7. Updates to Terms' },
];

export default function TermsPage() {
  const sectionClass = 'rounded-[18px] border border-line bg-surface p-6 sm:p-7 scroll-mt-20';
  const h2Class = 'mb-2.5 text-lg font-bold tracking-tight';
  const listClass = 'mt-2.5 list-disc space-y-2 pl-5 text-[14.5px] text-muted';
  const pClass = 'text-[14.5px] text-muted leading-relaxed';

  return (
    <>
      <LegalLayout
        title="Terms of Service"
        subtitle="Effective Date: December 30, 2026 · CodSync"
        toc={TERMS_TOC}
      >
        <div className="flex flex-col gap-5">
          <section id="acceptance" className={sectionClass}>
            <h2 className={h2Class}>1. Acceptance of Terms</h2>
            <p className={pClass}>
              By downloading, installing, or using CodSync (&quot;the App&quot;), you agree to these Terms of Service and our{' '}
              <Link to="/privacy" className="font-semibold text-brand-strong hover:underline">
                Privacy Policy
              </Link>
              . If you do not agree, do not use the App.
            </p>
          </section>

          <section id="accounts" className={sectionClass}>
            <h2 className={h2Class}>2. Accounts &amp; Handle Verification</h2>
            <ul className={listClass}>
              <li>You must sign in using a valid Google account and provide accurate onboarding details (Name and College).</li>
              <li>
                You may only link and verify coding platform handles that belong to you. Claiming another person&apos;s handle
                or impersonating another user is prohibited and will result in verification removal or account suspension.
              </li>
              <li>
                If another account legitimately verifies ownership of a shared handle, verification for the previous holder is
                automatically revoked.
              </li>
            </ul>
          </section>

          <section id="acceptable-use" className={sectionClass}>
            <h2 className={h2Class}>3. Acceptable Use</h2>
            <p className={pClass}>You agree not to:</p>
            <ul className={listClass}>
              <li>Attempt to bypass sync rate limits, cooldown timers, or API authentication controls.</li>
              <li>Use automated scripts or abuse CodSync endpoints to scrape third-party platforms or disrupt service availability.</li>
              <li>Submit offensive, misleading, or unlawful usernames, display names, or custom college names.</li>
            </ul>
          </section>

          <section id="third-party" className={sectionClass}>
            <h2 className={h2Class}>4. Third-Party Coding Platforms</h2>
            <p className={pClass}>
              CodSync is an independent companion analytics tool and is{' '}
              <strong className="text-ink">not affiliated with, endorsed by, or sponsored by</strong> LeetCode, Codeforces,
              CodeChef, GeeksforGeeks, HackerRank, or AtCoder. All platform statistics, ratings, and contest schedules depend on
              public availability of those platforms.
            </p>
          </section>

          <section id="availability" className={sectionClass}>
            <h2 className={h2Class}>5. Service Availability &amp; Disclaimer</h2>
            <p className={pClass}>
              CodSync is provided on an <strong className="text-ink">&quot;as is&quot;</strong> and{' '}
              <strong className="text-ink">&quot;as available&quot;</strong> basis without warranties of any kind. While we
              strive for reliable contest push reminders and accurate stats synchronization, we do not guarantee uninterrupted
              uptime or real-time delivery if upstream platforms or mobile push networks experience outages.
            </p>
          </section>

          <section id="termination" className={sectionClass}>
            <h2 className={h2Class}>6. Termination</h2>
            <p className={pClass}>
              You may stop using CodSync and delete your account anytime inside{' '}
              <strong className="text-ink">Profile → Settings → Delete account</strong>. We reserve the right to suspend
              accounts that violate these Terms or abuse platform resources.
            </p>
          </section>

          <section id="changes" className={sectionClass}>
            <h2 className={h2Class}>7. Contact &amp; Updates</h2>
            <p className={pClass}>
              We may update these Terms periodically. Continued use of CodSync after changes take effect constitutes acceptance.
              Questions? Reach us at{' '}
              <a href={`mailto:${CODSYNC_LINKS.supportEmail}`} className="font-semibold text-brand-strong hover:underline">
                {CODSYNC_LINKS.supportEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </LegalLayout>

      <Footer />
    </>
  );
}
