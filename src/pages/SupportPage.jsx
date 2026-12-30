import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import CircleBackdrop from '../components/CircleBackdrop';
import Footer from '../components/Footer';
import { EASE_OUT_EXPO, Reveal } from '../components/MotionPrimitives';
import { useApp } from '../context/AppContext';
import { CODSYNC_LINKS, FAQ_ITEMS } from '../data/siteData';

export default function SupportPage() {
  const { showToast } = useApp();
  const [openIndex, setOpenIndex] = useState(0);
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'Handle Verification Issue',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[CodSync Support] ${form.topic}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nAccount Email: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${CODSYNC_LINKS.supportEmail}?subject=${subject}&body=${body}`;
    showToast('Opening your mail app to send your support request.');
  };

  const inputClass =
    'w-full rounded-xl border border-line bg-elevated px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none';

  return (
    <>
      <main>
        <section className="border-b border-line-soft bg-gradient-to-b from-brand/[0.06] to-transparent py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <span className="inline-flex items-center rounded-full border border-success/35 bg-success-soft px-3.5 py-1.5 text-xs font-semibold text-success">
              Support Center
            </span>
            <h1 className="mt-3.5 mb-2 text-3xl font-extrabold tracking-tight sm:text-4xl">How can we help?</h1>
            <p className="text-sm text-muted sm:text-[15px]">
              Troubleshooting handle verification, contest alerts, syncing, or your CodSync account.
            </p>
          </div>
        </section>

        <section className="py-10 sm:py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="mb-4 text-[22px] font-extrabold tracking-tight">Frequently Asked Questions</h2>

            <div className="flex flex-col gap-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question} className="overflow-hidden rounded-2xl border border-line bg-surface">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold text-ink transition hover:bg-elevated/40"
                    >
                      <span>{item.question}</span>
                      <span className="text-lg font-bold text-brand">{isOpen ? '−' : '+'}</span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-line-soft px-5 pt-3.5 pb-4 text-sm leading-relaxed text-muted">
                            <p>{item.answer}</p>
                            {item.bullets && (
                              <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
                                {item.bullets.map((b) => (
                                  <li key={b.label}>
                                    <strong className="text-ink">{b.label}</strong> {b.text}
                                  </li>
                                ))}
                              </ul>
                            )}
                            {item.closing && <p className="mt-2.5">{item.closing}</p>}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="mt-9 grid grid-cols-1 gap-5 lg:grid-cols-2">
              <CircleBackdrop className="rounded-[18px] border border-brand-line bg-surface p-6 shadow-[var(--card-shadow)]">
                <h3 className="mb-2 text-xl font-bold">Direct Support</h3>
                <p className="mb-4 text-sm text-muted">
                  Need help with Google Sign-In, a missing college leaderboard, or contest reminders? Write to us directly.
                </p>

                <div className="flex flex-col gap-3 text-sm">
                  <div className="rounded-xl border border-line-soft bg-elevated px-3.5 py-3">
                    <div className="text-xs font-semibold text-muted">Support Email</div>
                    <a
                      href={`mailto:${CODSYNC_LINKS.supportEmail}`}
                      className="mt-1 inline-block font-bold text-brand-strong hover:underline"
                    >
                      {CODSYNC_LINKS.supportEmail}
                    </a>
                  </div>

                  <div className="rounded-xl border border-line-soft bg-elevated px-3.5 py-3">
                    <div className="text-xs font-semibold text-muted">Response Time</div>
                    <div className="mt-1 font-semibold">Usually within 24–48 hours</div>
                  </div>

                  <div className="rounded-xl border border-line-soft bg-elevated px-3.5 py-3">
                    <div className="text-xs font-semibold text-muted">App Identifier</div>
                    <div className="mt-1 font-semibold">com.codsync.app (iOS &amp; Android)</div>
                  </div>
                </div>
              </CircleBackdrop>

              <div className="rounded-[18px] border border-line bg-surface p-6">
                <h3 className="mb-3.5 text-xl font-bold">Send a Support Message</h3>
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div>
                    <label htmlFor="sf-name" className="mb-1.5 block text-[13px] font-semibold text-muted">
                      Your Name
                    </label>
                    <input
                      id="sf-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Mohit Kumar"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="sf-email" className="mb-1.5 block text-[13px] font-semibold text-muted">
                      Google Account Email
                    </label>
                    <input
                      id="sf-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@gmail.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="sf-topic" className="mb-1.5 block text-[13px] font-semibold text-muted">
                      Topic
                    </label>
                    <select
                      id="sf-topic"
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className={inputClass}
                    >
                      <option>Handle Verification Issue</option>
                      <option>Contest Reminders / Push Alerts</option>
                      <option>Sync &amp; Analytics</option>
                      <option>Account &amp; Data Deletion</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="sf-message" className="mb-1.5 block text-[13px] font-semibold text-muted">
                      Details
                    </label>
                    <textarea
                      id="sf-message"
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us what happened and which platform or device you are using."
                      className={`${inputClass} resize-y`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-[#121214] shadow-md transition hover:bg-brand-strong"
                  >
                    Send Support Email
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
