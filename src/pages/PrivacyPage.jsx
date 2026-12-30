import { Link } from 'react-router-dom';
import LegalLayout from '../components/LegalLayout';
import Footer from '../components/Footer';
import { CODSYNC_LINKS } from '../data/siteData';

const PRIVACY_TOC = [
  { id: 'overview', label: '1. Overview' },
  { id: 'data-collected', label: '2. Data We Collect' },
  { id: 'how-used', label: '3. How We Use Your Data' },
  { id: 'sharing', label: '4. Public Profiles & Sharing' },
  { id: 'security', label: '5. Security & Storage' },
  { id: 'deletion', label: '6. Account & Data Deletion' },
  { id: 'children', label: "7. Children's Privacy" },
  { id: 'contact', label: '8. Contact Us' },
];

export default function PrivacyPage() {
  const sectionClass = 'rounded-[18px] border border-line bg-surface p-6 sm:p-7 scroll-mt-20';
  const h2Class = 'mb-2.5 text-lg font-bold tracking-tight';
  const listClass = 'mt-2.5 list-disc space-y-2 pl-5 text-[14.5px] text-muted';
  const pClass = 'text-[14.5px] text-muted leading-relaxed';

  return (
    <>
      <LegalLayout
        title="Privacy Policy"
        subtitle="Effective Date: December 30, 2026 · Developer: Mohit Kumar (CodSync)"
        toc={PRIVACY_TOC}
      >
        <div className="flex flex-col gap-5">
          <section id="overview" className={sectionClass}>
            <h2 className={h2Class}>1. Overview</h2>
            <p className={pClass}>
              CodSync (&quot;we&quot;, &quot;our&quot;, or &quot;the App&quot;) helps developers aggregate public statistics from
              competitive programming platforms, view leaderboards, and receive contest reminders. We respect your privacy
              and only collect data needed to run core app functionality. We do <strong className="text-ink">not</strong> sell
              your personal data and we do <strong className="text-ink">not</strong> serve third-party advertising SDKs or
              cross-app tracking.
            </p>
          </section>

          <section id="data-collected" className={sectionClass}>
            <h2 className={h2Class}>2. Information We Collect</h2>
            <ul className={listClass}>
              <li>
                <strong className="text-ink">Google Account Information:</strong> When you sign in with Google, we receive your
                Google account identifier, name, email address, and profile avatar URL. We never receive or store your Google
                password.
              </li>
              <li>
                <strong className="text-ink">Profile &amp; College Details:</strong> Your display name, CodSync username,
                college/university name (selected or typed during onboarding), and device time zone.
              </li>
              <li>
                <strong className="text-ink">Public Coding Platform Handles &amp; Stats:</strong> Usernames you link for
                LeetCode, Codeforces, CodeChef, GeeksforGeeks, HackerRank, and AtCoder, along with publicly available solved
                problem counts, submission activity, topic breakdowns, and contest ratings once verified.
              </li>
              <li>
                <strong className="text-ink">Push Notification Tokens:</strong> If you enable contest reminders, we store your
                device push token (Expo / APNs / FCM) and device platform (<code>ios</code> or <code>android</code>) solely to
                deliver scheduled contest notifications.
              </li>
              <li>
                <strong className="text-ink">On-Device Storage:</strong> Authentication tokens and theme preferences are stored
                securely on your device using platform secure storage (<code>iOS Keychain</code> /{' '}
                <code>Android Keystore</code>).
              </li>
            </ul>
          </section>

          <section id="how-used" className={sectionClass}>
            <h2 className={h2Class}>3. How We Use Your Data</h2>
            <ul className={listClass}>
              <li>Authenticate your account and keep your session active.</li>
              <li>
                Verify ownership of linked coding handles via a temporary one-time verification code placed by you on your public
                profile.
              </li>
              <li>Compute your Pulse Score, analytics charts, streaks, and Global / College leaderboard rankings.</li>
              <li>Send timely push notifications 5, 10, or 30 minutes before contests you subscribe to.</li>
            </ul>
          </section>

          <section id="sharing" className={sectionClass}>
            <h2 className={h2Class}>4. Public Profiles &amp; Third-Party Services</h2>
            <p className={pClass}>
              Your CodSync display name, username, college name, avatar, and stats from{' '}
              <strong className="text-ink">verified</strong> coding platforms may appear on the CodSync Global and College
              leaderboards and public profile view. Your email address and push device tokens are kept private and are never
              displayed publicly.
            </p>
            <p className={`${pClass} mt-2.5`}>
              We rely on trusted infrastructure providers strictly to operate CodSync: cloud hosting (Render), managed
              PostgreSQL (Neon), Google OAuth token verification, and Expo Push / APNs / FCM notification delivery.
            </p>
          </section>

          <section id="security" className={sectionClass}>
            <h2 className={h2Class}>5. Security &amp; Data Retention</h2>
            <p className={pClass}>
              All API traffic between the mobile app and our backend uses HTTPS/TLS encryption. Refresh tokens are stored hashed
              on the server and automatically rotated. We retain your profile and analytics data only for as long as your
              account remains active.
            </p>
          </section>

          <section id="deletion" className={sectionClass}>
            <h2 className={h2Class}>6. Account &amp; Data Deletion</h2>
            <p className={pClass}>You can permanently delete your CodSync account and all associated data at any time:</p>
            <ul className={listClass}>
              <li>
                <strong className="text-ink">In the App:</strong> Open{' '}
                <strong className="text-ink">Profile → Settings (⚙) → Delete account</strong>. This immediately deletes your
                user record, linked platform accounts, synced stats, contest subscriptions, and push device tokens from our
                database.
              </li>
              <li>
                <strong className="text-ink">By Email:</strong> If you no longer have access to the app, email{' '}
                <a href={`mailto:${CODSYNC_LINKS.supportEmail}`} className="font-semibold text-brand-strong hover:underline">
                  {CODSYNC_LINKS.supportEmail}
                </a>{' '}
                from your registered Google email with the subject <em>&quot;CodSync Account Deletion Request&quot;</em>, and we
                will remove your data within 7 business days.
              </li>
            </ul>
          </section>

          <section id="children" className={sectionClass}>
            <h2 className={h2Class}>7. Children&apos;s Privacy</h2>
            <p className={pClass}>
              CodSync is not directed to children under the age of 13. If you believe a child under 13 has provided personal
              information through the App, please contact us so we can delete that information promptly.
            </p>
          </section>

          <section id="contact" className={sectionClass}>
            <h2 className={h2Class}>8. Contact Us</h2>
            <p className={pClass}>
              If you have questions about this Privacy Policy or your personal data, contact us at{' '}
              <a href={`mailto:${CODSYNC_LINKS.supportEmail}`} className="font-semibold text-brand-strong hover:underline">
                {CODSYNC_LINKS.supportEmail}
              </a>{' '}
              or visit our{' '}
              <Link to="/support" className="font-semibold text-brand-strong hover:underline">
                Support Center
              </Link>
              .
            </p>
          </section>
        </div>
      </LegalLayout>

      <Footer />
    </>
  );
}
