import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import SectionHeader from './SectionHeader';
import { EASE_OUT_EXPO, StaggerContainer, StaggerItem } from './MotionPrimitives';
import { SCREENSHOTS } from '../data/siteData';

export default function ScreensShowcase() {
  const [selectedShot, setSelectedShot] = useState(null);

  return (
    <>
      <section id="screens" className="relative overflow-hidden py-18 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,161,22,0.09)_0%,rgba(0,184,163,0.06)_45%,transparent_72%)] blur-2xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            index="02"
            eyebrow="App Interface"
            title="Crafted for"
            accent="clarity"
            titleEnd="and daily speed."
            accentTone="success"
            description="Explore how CodSync turns raw submission history, rating curves, and contest schedules into clean mobile views."
            meta={
              <span className="rounded-full border border-success/35 bg-success-soft px-2.5 py-0.5 text-[11px] font-semibold text-success">
                Tap any screen to zoom ↗
              </span>
            }
          />

          <StaggerContainer className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:py-4" stagger={0.075}>
            {SCREENSHOTS.map((shot, idx) => (
              <StaggerItem
                key={shot.caption}
                y={28}
                className={idx % 2 === 0 ? 'lg:-translate-y-2' : 'lg:translate-y-3'}
              >
                <motion.button
                  type="button"
                  onClick={() => setSelectedShot(shot)}
                  whileHover={{ y: -8, scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className="group block w-full min-w-0 cursor-pointer overflow-hidden rounded-[22px] border border-line bg-surface p-2 text-left transition-colors hover:border-brand-line hover:shadow-[0_22px_50px_rgba(255,161,22,0.14)]"
                >
                  <div className="overflow-hidden rounded-[14px] bg-bg">
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      loading="eager"
                      className="block w-full transition duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex items-center justify-between px-1.5 pt-2.5 pb-1">
                    <span className="text-xs font-semibold text-muted transition-colors group-hover:text-ink sm:text-[13px]">
                      {shot.caption}
                    </span>
                    <span className="text-xs font-bold text-brand opacity-0 transition-opacity group-hover:opacity-100">
                      ↗
                    </span>
                  </div>
                </motion.button>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Lightbox Modal */}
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
                className="absolute top-5 right-5 z-10 grid h-8 w-8 place-items-center rounded-full bg-black/75 text-sm font-bold text-white transition hover:bg-brand hover:text-[#121214]"
              >
                ✕
              </button>
              <img src={selectedShot.src} alt={selectedShot.alt} className="w-full rounded-[20px]" />
              <div className="pt-3 pb-1 text-center text-sm font-bold text-ink">{selectedShot.caption}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
