import { motion } from 'motion/react';
import CircleBackdrop from './CircleBackdrop';
import StoreBadges from './StoreBadges';
import { Reveal } from './MotionPrimitives';

export default function BottomCta() {
  return (
    <section className="py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <CircleBackdrop className="rounded-[28px] border border-brand-line bg-gradient-to-br from-brand/12 via-surface to-success/[0.08] px-6 py-10 text-center sm:px-10 sm:py-14">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="mx-auto mb-5 grid h-16 w-16 place-items-center overflow-hidden rounded-2xl border border-brand-line bg-surface shadow-[0_14px_32px_rgba(255,161,22,0.22)]"
            >
              <img src="/assets/icon.png" alt="CodSync Logo" className="h-full w-full object-cover" />
            </motion.div>

            <h2 className="mx-auto max-w-xl text-2xl font-extrabold tracking-tight sm:text-[38px]">
              Ready to sync your coding journey?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-[15px] text-muted sm:text-base">
              Download CodSync on iOS or Android and track every solved problem, rating curve, and upcoming contest in
              one app.
            </p>

            <div className="mt-7">
              <StoreBadges variant="pill" centered />
            </div>
          </CircleBackdrop>
        </Reveal>
      </div>
    </section>
  );
}
