import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import CircleBackdrop from '../components/CircleBackdrop';
import HeroSection from '../components/HeroSection';
import StoreBadges from '../components/StoreBadges';
import Footer from '../components/Footer';
import { FeatureIcon, PlatformIcon } from '../components/Icons';
import { EASE_OUT_EXPO, Reveal, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';
import { FEATURES, PLATFORMS, SCREENSHOTS, VERIFICATION_STEPS } from '../data/siteData';

export default function HomePage() {
  const [selectedShot, setSelectedShot] = useState(null);

  return (
    <>
      <main>
        <HeroSection />

        {/* 6 Platforms Strip */}
        <section id="platforms" className="border-y border-line-soft py-7">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <StaggerContainer className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" stagger={0.055}>
              {PLATFORMS.map((platform) => (
                <StaggerItem key={platform.key} y={14}>
                  <motion.div
                    whileHover={{ y: -3, borderColor: 'var(--brand-line)' }}
                    transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                    className="flex min-w-0 items-center gap-2.5 rounded-xl border border-line bg-surface px-3.5 py-3 text-sm font-semibold transition-colors"
                  >
                    <span
                      className="grid h-7 w-7 shrink-0 place-items-center rounded-lg"
                      style={{ background: platform.bg }}
                    >
                      <PlatformIcon name={platform.key} />
                    </span>
                    <span className="truncate">{platform.name}</span>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Core Features */}
        <section id="features" className="py-16 sm:py-22">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="mb-10 max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-brand-line bg-brand-soft px-3.5 py-1.5 text-xs font-semibold text-brand-strong">
                Everything you need
              </span>
              <h2 className="mt-3 mb-2.5 text-3xl font-extrabold tracking-tight sm:text-[38px]">
                Built for competitive programmers and college peers.
              </h2>
              <p className="text-[15px] text-muted">
                No spreadsheets, no stale screenshots. Every metric is verified against your live public coding handles.
              </p>
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
              {FEATURES.map((feature) => (
                <StaggerItem key={feature.key} y={24}>
                  <motion.article
                    whileHover={{ y: -5 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className="group h-full min-w-0 rounded-[18px] border border-line bg-surface p-6 transition-colors hover:border-brand-line hover:shadow-[0_18px_42px_rgba(0,0,0,0.28)]"
                  >
                    <div
                      className={`mb-3.5 grid h-11 w-11 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${
                        feature.tone === 'brand'
                          ? 'bg-brand-soft text-brand'
                          : 'bg-success-soft text-success'
                      }`}
                    >
                      <FeatureIcon name={feature.key} />
                    </div>
                    <h3 className="mb-1.5 text-[17px] font-bold">{feature.title}</h3>
                    <p className="text-sm text-muted">{feature.description}</p>
                  </motion.article>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* App Screenshots Showcase */}
        <section id="screens" className="py-16 sm:py-22">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex items-center rounded-full border border-brand-line bg-brand-soft px-3.5 py-1.5 text-xs font-semibold text-brand-strong">
                  Inside CodSync
                </span>
                <h2 className="mt-3 mb-2.5 text-3xl font-extrabold tracking-tight sm:text-[38px]">
                  Crafted for speed, clarity, and dark-mode comfort.
                </h2>
                <p className="text-[15px] text-muted">
                  Click any screen to inspect full-size mobile views.
                </p>
              </div>
            </Reveal>

            <StaggerContainer className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5" stagger={0.075}>
              {SCREENSHOTS.map((shot) => (
                <StaggerItem key={shot.caption} y={26}>
                  <motion.button
                    type="button"
                    onClick={() => setSelectedShot(shot)}
                    whileHover={{ y: -7, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className="group block w-full min-w-0 cursor-pointer overflow-hidden rounded-2xl border border-line bg-surface p-2 text-left transition-colors hover:border-brand-line hover:shadow-[0_20px_48px_rgba(255,161,22,0.12)]"
                  >
                    <div className="overflow-hidden rounded-[10px]">
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        loading="lazy"
                        className="block w-full transition duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="pt-2.5 pb-1 text-center text-[13px] font-semibold text-muted transition-colors group-hover:text-ink">
                      {shot.caption}
                    </div>
                  </motion.button>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* How Verification Works */}
        <section id="verification" className="py-16 sm:py-22">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="mb-10 max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-success/35 bg-success-soft px-3.5 py-1.5 text-xs font-semibold text-success">
                Trusted &amp; Authentic
              </span>
              <h2 className="mt-3 mb-2.5 text-3xl font-extrabold tracking-tight sm:text-[38px]">
                Verify ownership once in under 30 seconds.
              </h2>
              <p className="text-[15px] text-muted">
                Unverified handles never show stats or leaderboard rankings until you prove ownership.
              </p>
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 gap-4 md:grid-cols-3" stagger={0.09}>
              {VERIFICATION_STEPS.map((item) => (
                <StaggerItem key={item.step} y={24}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className="h-full min-w-0 rounded-[18px] border border-line bg-surface p-6 transition-colors hover:border-brand-line"
                  >
                    <div className="mb-3.5 grid h-8 w-8 place-items-center rounded-full border border-brand-line bg-brand-soft text-sm font-extrabold text-brand">
                      {item.step}
                    </div>
                    <h3 className="mb-2 text-[17px] font-bold">{item.title}</h3>
                    <p className="text-sm text-muted">{item.description}</p>
                    {item.code && (
                      <span className="mt-2.5 inline-block rounded-lg border border-dashed border-brand-line bg-brand-soft px-3 py-1.5 font-mono text-sm font-bold tracking-[2px] text-brand-strong">
                        {item.code}
                      </span>
                    )}
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-16 sm:py-22">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <CircleBackdrop className="rounded-3xl border border-brand-line bg-gradient-to-br from-brand/12 via-surface to-success/[0.08] p-7 sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-6">
                  <div>
                    <h2 className="mb-2 text-2xl font-extrabold tracking-tight sm:text-[34px]">
                      Ready to sync your coding journey?
                    </h2>
                    <p className="max-w-lg text-[15px] text-muted">
                      Download CodSync on iOS or Android and track every solved problem and upcoming contest from one app.
                    </p>
                  </div>
                  <StoreBadges />
                </div>
              </CircleBackdrop>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Fullscreen Screenshot Lightbox Modal */}
      <AnimatePresence>
        {selectedShot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedShot(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-sm overflow-hidden rounded-[28px] border border-brand-line bg-surface p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedShot(null)}
                aria-label="Close preview"
                className="absolute top-5 right-5 z-10 grid h-8 w-8 place-items-center rounded-full bg-black/70 text-sm font-bold text-white transition hover:bg-brand hover:text-[#121214]"
              >
                ✕
              </button>
              <img src={selectedShot.src} alt={selectedShot.alt} className="w-full rounded-[20px]" />
              <div className="pt-3 pb-1 text-center text-sm font-bold text-ink">{selectedShot.caption}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer showBrandBadge />
    </>
  );
}
