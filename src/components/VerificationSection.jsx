import { useState } from 'react';
import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';
import { EASE_OUT_EXPO, StaggerContainer, StaggerItem } from './MotionPrimitives';
import { useApp } from '../context/AppContext';

const CODE = 'cs7k4q2m';

export default function VerificationSection() {
  const { showToast } = useApp();
  const [copied, setCopied] = useState(false);
  const [verifiedDemo, setVerifiedDemo] = useState(true);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CODE);
    } catch {
      // Clipboard API fallback ignored if denied
    }
    setCopied(true);
    showToast(`Copied verification code "${CODE}"`);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="verification" className="py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="03"
          eyebrow="Ownership & Trust"
          title="Prove handles in"
          accent="under 30 seconds."
          description="Unverified handles never appear on dashboards or leaderboards. Prove ownership once with a public lowercase code — no passwords ever."
          meta={
            <>
              <span className="rounded-full border border-success/35 bg-success-soft px-2.5 py-0.5 text-[11px] font-semibold text-success">
                ✓ Zero Passwords Stored
              </span>
              <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-muted">
                Restore name anytime
              </span>
            </>
          }
        />

        <div className="relative">
          {/* Horizontal animated track connecting steps on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 right-[16%] left-[16%] hidden h-0.5 overflow-hidden bg-line md:block"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1, ease: EASE_OUT_EXPO }}
              style={{ originX: 0 }}
              className="h-full w-full bg-gradient-to-r from-brand via-brand-strong to-success"
            />
          </div>

          <StaggerContainer className="relative z-10 grid grid-cols-1 gap-5 md:grid-cols-3" stagger={0.1}>
            {/* Step 1 */}
            <StaggerItem y={24}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="flex h-full flex-col justify-between rounded-[22px] border border-line bg-surface p-6 transition-colors hover:border-brand-line"
              >
                <div>
                  <div className="mb-4 grid h-9 w-9 place-items-center rounded-full border border-brand-line bg-brand text-sm font-extrabold text-[#121214] shadow-md">
                    1
                  </div>
                  <h3 className="mb-2 text-lg font-bold">Sign in &amp; pick your college</h3>
                  <p className="text-sm text-muted">
                    Authenticate with Google, enter your name, and search 1,200+ Indian colleges (or type your own).
                  </p>
                </div>

                <div className="mt-5 rounded-xl border border-line-soft bg-elevated px-3.5 py-2.5 text-xs">
                  <div className="text-[10px] font-semibold text-muted uppercase">College</div>
                  <div className="mt-0.5 flex items-center justify-between font-semibold text-ink">
                    <span>Chandigarh University</span>
                    <span className="text-brand">▾</span>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>

            {/* Step 2 */}
            <StaggerItem y={24}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="flex h-full flex-col justify-between rounded-[22px] border border-line bg-surface p-6 transition-colors hover:border-brand-line"
              >
                <div>
                  <div className="mb-4 grid h-9 w-9 place-items-center rounded-full border border-brand-line bg-brand text-sm font-extrabold text-[#121214] shadow-md">
                    2
                  </div>
                  <h3 className="mb-2 text-lg font-bold">Paste your one-time code</h3>
                  <p className="text-sm text-muted">
                    Copy the lowercase alphanumeric code into your public Name or First name field (no password ever).
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-dashed border-brand-line bg-brand-soft px-3.5 py-2.5">
                  <span className="font-mono text-sm font-extrabold tracking-[2px] text-brand-strong">{CODE}</span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="rounded-lg bg-surface px-2.5 py-1 text-xs font-bold text-ink transition hover:bg-brand hover:text-[#121214]"
                  >
                    {copied ? 'Copied ✓' : 'Copy'}
                  </button>
                </div>
              </motion.div>
            </StaggerItem>

            {/* Step 3 */}
            <StaggerItem y={24}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="flex h-full flex-col justify-between rounded-[22px] border border-line bg-surface p-6 transition-colors hover:border-brand-line"
              >
                <div>
                  <div className="mb-4 grid h-9 w-9 place-items-center rounded-full border border-success/40 bg-success text-sm font-extrabold text-[#081210] shadow-md">
                    3
                  </div>
                  <h3 className="mb-2 text-lg font-bold">Check &amp; restore your name</h3>
                  <p className="text-sm text-muted">
                    Tap Check now. Once Verified appears, restore your original profile name right away.
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between rounded-xl border border-line-soft bg-elevated px-3.5 py-2.5 text-xs">
                  <span className="font-semibold text-ink">mohitxdev</span>
                  <button
                    type="button"
                    onClick={() => setVerifiedDemo((v) => !v)}
                    className={`rounded-full px-2.5 py-1 font-bold transition ${
                      verifiedDemo
                        ? 'border border-success/35 bg-success-soft text-success'
                        : 'border border-brand-line bg-brand-soft text-brand'
                    }`}
                  >
                    {verifiedDemo ? '✓ Verified' : 'Check now'}
                  </button>
                </div>
              </motion.div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
