import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import StoreBadges from './StoreBadges';
import { EASE_OUT_EXPO } from './MotionPrimitives';

const HERO_TABS = [
  { id: 'home', label: 'Pulse Home' },
  { id: 'analytics', label: 'Rating Curves' },
  { id: 'contests', label: 'Contests' },
];

const HERO_BARS = [
  { label: 'Easy', count: 482, width: '74%', barColor: 'bg-[#00b8a3]', textColor: 'text-[#00b8a3]' },
  { label: 'Medium', count: 614, width: '82%', barColor: 'bg-[#ffc01e]', textColor: 'text-[#ffc01e]' },
  { label: 'Hard', count: 188, width: '42%', barColor: 'bg-[#ef4743]', textColor: 'text-[#ef4743]' },
];

const HERO_CONTESTS = [
  { platform: 'Codeforces', title: 'Codeforces Round 998 (Div. 2)', time: 'Starts in 12m', alert: '10m alert', accent: '#60a5fa' },
  { platform: 'LeetCode', title: 'Weekly Contest 432', time: 'Sun • 8:00 AM', alert: '30m alert', accent: '#ffa116' },
  { platform: 'CodeChef', title: 'Starters 172 (Rated)', time: 'Wed • 8:00 PM', alert: '5m alert', accent: '#d4a57e' },
];

function PhoneScreenContent({ tabId }) {
  if (tabId === 'analytics') {
    return (
      <div className="flex h-full flex-col justify-between p-4 pt-9 text-left text-[#f4f4f6]">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-wide text-[#9a9aa6] uppercase">Rating Curve</span>
            <span className="rounded-full bg-[#ffa116]/15 px-2 py-0.5 text-[10px] font-bold text-[#ffa116]">Codeforces</span>
          </div>
          <div className="mt-2 flex items-baseline gap-2.5">
            <span className="tnum text-2xl font-extrabold">1,948</span>
            <span className="tnum text-[11px] font-semibold text-[#00b8a3]">Max 1,984</span>
          </div>
          <div className="mt-3 rounded-xl border border-white/10 bg-[#1b1b1e] p-3">
            <svg viewBox="0 0 220 90" className="h-24 w-full overflow-visible">
              <defs>
                <linearGradient id="cfArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffa116" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#ffa116" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M 4 74 C 32 68, 48 56, 74 58 C 102 60, 120 34, 148 38 C 174 42, 194 18, 216 12 L 216 86 L 4 86 Z"
                fill="url(#cfArea)"
              />
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
                d="M 4 74 C 32 68, 48 56, 74 58 C 102 60, 120 34, 148 38 C 174 42, 194 18, 216 12"
                fill="none"
                stroke="#ffa116"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="216" cy="12" r="4" fill="#ffa116" />
            </svg>
          </div>
        </div>

        <div className="space-y-2 rounded-xl border border-white/10 bg-[#1b1b1e] p-3">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-[#9a9aa6]">6-Month Active Days</span>
            <span className="font-bold text-[#00b8a3]">142 days</span>
          </div>
          <div className="grid grid-cols-12 gap-1">
            {Array.from({ length: 36 }).map((_, i) => (
              <span
                key={i}
                className={`h-2.5 rounded-[2px] ${
                  i % 7 === 0
                    ? 'bg-white/10'
                    : i % 3 === 0
                      ? 'bg-[#00b8a3]'
                      : i % 2 === 0
                        ? 'bg-[#00b8a3]/55'
                        : 'bg-[#00b8a3]/25'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (tabId === 'contests') {
    return (
      <div className="flex h-full flex-col justify-between p-4 pt-9 text-left text-[#f4f4f6]">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold">Upcoming Contests</span>
            <span className="rounded-full bg-[#00b8a3]/15 px-2 py-0.5 text-[10px] font-bold text-[#00b8a3]">Alerts On</span>
          </div>
          <div className="mt-3 space-y-2.5">
            {HERO_CONTESTS.map((c) => (
              <div key={c.title} className="rounded-xl border border-white/10 bg-[#1b1b1e] p-3">
                <div className="flex items-center justify-between text-[10px] font-bold">
                  <span style={{ color: c.accent }}>{c.platform}</span>
                  <span className="rounded-full bg-white/8 px-2 py-0.5 text-[#00b8a3]">{c.alert}</span>
                </div>
                <div className="mt-1 text-xs font-bold leading-snug">{c.title}</div>
                <div className="mt-1 text-[11px] text-[#9a9aa6]">{c.time}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#ffa116]/30 bg-[#ffa116]/10 px-3 py-2 text-center text-[11px] font-semibold text-[#ffb340]">
          Tap any contest to set 5m / 10m / 30m push alert
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between p-4 pt-9 text-left text-[#f4f4f6]">
      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#ffa116]/45 bg-[#ffa116]/15 text-xs font-extrabold text-[#ffa116]">
              MK
            </div>
            <div>
              <div className="text-[10px] text-[#9a9aa6]">Verified Profile</div>
              <div className="text-sm font-bold leading-tight">Mohit Kumar</div>
            </div>
          </div>
          <span className="rounded-full border border-[#00b8a3]/35 bg-[#00b8a3]/15 px-2 py-0.5 text-[10px] font-bold text-[#00b8a3]">
            ▲ +84
          </span>
        </div>

        <div className="mt-3.5 rounded-2xl border border-[#ffa116]/30 bg-[#1b1b1e] p-3.5">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="text-[10px] font-semibold text-[#9a9aa6]">Pulse Score</div>
              <div className="tnum text-[32px] leading-tight font-extrabold">2,140</div>
            </div>
            <div className="text-right">
              <div className="text-[10px] text-[#9a9aa6]">Streak</div>
              <div className="tnum text-sm font-bold text-[#ffa116]">24d</div>
            </div>
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-[#242429] px-2.5 py-2">
              <div className="text-[9px] text-[#9a9aa6]">Global Rank</div>
              <div className="tnum text-sm font-bold">#142</div>
            </div>
            <div className="rounded-lg bg-[#242429] px-2.5 py-2">
              <div className="text-[9px] text-[#9a9aa6]">College Rank</div>
              <div className="tnum text-sm font-bold text-[#ffa116]">#4</div>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#1b1b1e] p-3.5">
        <div className="mb-2 flex items-baseline justify-between">
          <div>
            <div className="text-[10px] font-semibold text-[#9a9aa6]">Problems Solved</div>
            <div className="tnum text-xl font-extrabold">1,284</div>
          </div>
          <span className="text-[10px] font-semibold text-[#00b8a3]">56% active</span>
        </div>
        <div className="space-y-2 text-[11px] font-semibold">
          {HERO_BARS.map((bar) => (
            <div key={bar.label}>
              <div className="flex justify-between">
                <span className={bar.textColor}>{bar.label}</span>
                <span className="tnum">{bar.count}</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#242429]">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: bar.width }}
                  transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
                  className={`h-full rounded-full ${bar.barColor}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const stageRef = useRef(null);
  const [activeTab, setActiveTab] = useState(HERO_TABS[0]);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  const phoneY = useTransform(scrollYProgress, [0, 1], [16, -24]);
  const leftCardY = useTransform(scrollYProgress, [0, 1], [28, -46]);
  const rightCardY = useTransform(scrollYProgress, [0, 1], [38, -36]);

  return (
    <section id="download" className="relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20">
      {/* Subtle hero radial glows */}
      <div
        aria-hidden="true"
        className="animate-pulse-slow pointer-events-none absolute top-28 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,161,22,0.16)_0%,rgba(0,184,163,0.08)_46%,transparent_72%)] blur-2xl"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centered Header Content */}
        <div className="mx-auto max-w-3xl text-center">
          {/* Eyebrow line */}
          <motion.div
            initial={{ y: 10 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="mb-5 flex items-center justify-center gap-3 text-xs font-medium text-muted sm:text-[13px]"
          >
            <span className="hidden h-px w-14 bg-gradient-to-r from-transparent to-line sm:inline-block" />
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            <span>Track Every Coding Platform Today</span>
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            <span className="hidden h-px w-14 bg-gradient-to-l from-transparent to-line sm:inline-block" />
          </motion.div>

          {/* Clean 2-Line Centered Hero Headline */}
          <motion.h1
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="text-4xl font-extrabold leading-[1.08] tracking-[-1.3px] sm:text-5xl lg:text-[58px]"
          >
            Your Daily Companion
            <br />
            for{' '}
            <span className="inline-block bg-gradient-to-r from-brand via-brand-strong to-[#ffd166] bg-clip-text pr-2 font-extrabold italic text-transparent">
              Verified
            </span>{' '}
            Coding
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: EASE_OUT_EXPO }}
            className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-[17px]"
          >
            Unite LeetCode, Codeforces, CodeChef, GeeksforGeeks, HackerRank, and AtCoder into one sleek mobile
            experience with live rating curves, smart contest alerts, and college leaderboards.
          </motion.p>

          {/* Centered Store Pill CTA Buttons */}
          <motion.div
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="mt-7"
          >
            <StoreBadges variant="pill" centered />
          </motion.div>

          {/* Trust Row */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-muted sm:text-[13px]">
            <span className="inline-flex items-center gap-1.5">
              <strong className="text-success">✓</strong> 6 Platforms Synced
            </span>
            <span className="inline-flex items-center gap-1.5">
              <strong className="text-brand">✓</strong> 1,200+ Indian Colleges
            </span>
            <span className="inline-flex items-center gap-1.5">
              <strong className="text-cyan">✓</strong> 5m / 10m / 30m Alerts
            </span>
          </div>
        </div>

        {/* Centered Interactive App Promo Stage (Phone + Floating Side Cards + Callouts) */}
        <div ref={stageRef} className="relative mx-auto mt-10 max-w-5xl pt-6 sm:mt-14">
          {/* Decorative glowing blurred spheres in background */}
          <motion.div
            aria-hidden="true"
            animate={{ y: [0, -14, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-16 left-[8%] hidden h-44 w-44 rounded-full bg-brand/20 blur-2xl md:block"
          />
          <motion.div
            aria-hidden="true"
            animate={{ y: [0, 14, 0], scale: [1, 1.07, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-20 right-[8%] hidden h-48 w-48 rounded-full bg-success/20 blur-2xl md:block"
          />

          {/* Left Callout Pill */}
          <motion.div
            initial={{ y: 12, scale: 0.94 }}
            animate={{ y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="pointer-events-none absolute top-2 left-4 z-20 hidden lg:block"
          >
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative -rotate-3 rounded-2xl border border-brand-line bg-gradient-to-br from-brand to-[#ff8c00] px-4 py-2.5 text-center text-xs font-bold text-[#121214] shadow-[0_14px_30px_rgba(255,161,22,0.3)]"
            >
              <div>One-time verification</div>
              <div className="font-mono text-[11px] font-extrabold opacity-85">code: cs7k4q2m</div>
              <span className="absolute -right-2 -bottom-2.5 h-3 w-3 rounded-full bg-brand" />
              <span className="absolute -right-4 -bottom-5 h-2 w-2 rounded-full bg-brand/80" />
            </motion.div>
          </motion.div>

          {/* Right Callout Pill */}
          <motion.div
            initial={{ y: 12, scale: 0.94 }}
            animate={{ y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="pointer-events-none absolute top-0 right-4 z-20 hidden lg:block"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="relative rotate-3 rounded-2xl border border-success/40 bg-gradient-to-br from-success to-[#009688] px-4 py-2.5 text-center text-xs font-bold text-[#081210] shadow-[0_14px_30px_rgba(0,184,163,0.28)]"
            >
              <div>Live Contest Alerts</div>
              <div className="text-[11px] font-extrabold opacity-85">Never miss a rated round</div>
              <span className="absolute -bottom-2.5 -left-2 h-3 w-3 rounded-full bg-success" />
              <span className="absolute -bottom-5 -left-4 h-2 w-2 rounded-full bg-success/80" />
            </motion.div>
          </motion.div>

          {/* Stage Grid: Left Tilted Card | Center iPhone | Right Tilted Card */}
          <div className="relative flex flex-col items-center justify-center gap-6 md:flex-row md:items-end md:gap-4 lg:gap-7">
            {/* Left Tilted App Widget Card (Interactive Preview) */}
            <motion.div
              style={{ y: leftCardY }}
              initial={{ x: -24, rotate: -9 }}
              animate={{ x: 0, rotate: -6 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              whileHover={{ scale: 1.04, rotate: -3 }}
              onClick={() => setActiveTab(HERO_TABS[1])}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setActiveTab(HERO_TABS[1])}
              aria-label="Preview Rating Curves inside phone"
              className="group relative z-10 hidden w-[216px] cursor-pointer overflow-hidden rounded-[22px] border border-brand-line/60 bg-surface p-4 shadow-[0_26px_60px_rgba(0,0,0,0.45)] md:mb-14 md:block lg:w-[244px]"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="text-left"
              >
                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span className="text-muted">Rating Curve</span>
                  <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-bold text-brand">CF 1,948</span>
                </div>
                <div className="mt-2.5">
                  <svg viewBox="0 0 180 68" className="h-20 w-full overflow-visible">
                    <path
                      d="M 2 56 C 30 48, 52 54, 78 38 C 106 20, 132 28, 176 8"
                      fill="none"
                      stroke="#ffa116"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <circle cx="176" cy="8" r="4" fill="#ffa116" />
                  </svg>
                </div>
                <div className="mt-2 text-sm font-bold">Track Rating Curves</div>
                <div className="mt-2.5 flex items-center justify-between rounded-full bg-elevated px-3 py-1.5 text-[11px] font-bold">
                  <span className="inline-flex items-center gap-1.5 text-ink">
                    <span className="h-2 w-2 rounded-full bg-brand" />
                    Tap to preview
                  </span>
                  <span className="tnum text-success">+84</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Center Flagship iPhone Frame */}
            <motion.div
              style={{ y: phoneY }}
              initial={{ y: 20, scale: 0.96 }}
              animate={{ y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              className="relative z-20 w-[268px] sm:w-[292px] lg:w-[304px]"
            >
              {/* Soft outer rim glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[48px] bg-gradient-to-b from-brand/25 via-brand/5 to-success/20 blur-xl"
              />

              {/* Phone chassis */}
              <div className="relative overflow-hidden rounded-[42px] border-[3px] border-[#34343f] bg-[#0b0b0e] p-2.5 shadow-[0_32px_80px_rgba(0,0,0,0.65)]">
                {/* Dynamic Island */}
                <div className="pointer-events-none absolute top-4 left-1/2 z-30 flex h-6 w-24 -translate-x-1/2 items-center justify-end rounded-full bg-black px-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#1a1a24]" />
                </div>

                {/* Live Interactive CodSync Screen */}
                <div className="relative aspect-[9/16.8] overflow-hidden rounded-[32px] bg-[#121214]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                      className="h-full w-full"
                    >
                      <PhoneScreenContent tabId={activeTab.id} />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Interactive Screen Switcher Pills under phone */}
              <div className="mt-4 flex items-center justify-center gap-1">
                {HERO_TABS.map((tab) => {
                  const selected = tab.id === activeTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`relative whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition sm:px-3.5 sm:text-xs ${
                        selected ? 'text-[#121214]' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="hero-phone-tab"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-brand shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Right Tilted App Widget Card (Interactive Preview) */}
            <motion.div
              style={{ y: rightCardY }}
              initial={{ x: 24, rotate: 9 }}
              animate={{ x: 0, rotate: 6 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              whileHover={{ scale: 1.04, rotate: 3 }}
              onClick={() => setActiveTab(HERO_TABS[2])}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setActiveTab(HERO_TABS[2])}
              aria-label="Preview Contest Radar inside phone"
              className="group relative z-10 hidden w-[216px] cursor-pointer overflow-hidden rounded-[22px] border border-success/45 bg-surface p-4 shadow-[0_26px_60px_rgba(0,0,0,0.45)] md:mb-14 md:block lg:w-[244px]"
            >
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="text-left"
              >
                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span className="text-muted">Contest Radar</span>
                  <span className="rounded-full bg-success-soft px-2 py-0.5 text-[10px] font-bold text-success">Live</span>
                </div>
                <div className="mt-3 rounded-xl border border-line-soft bg-elevated p-3">
                  <div className="text-[10px] font-bold text-cyan">Codeforces Round 998</div>
                  <div className="mt-1 text-xs font-bold">Starts in 12 mins</div>
                  <div className="mt-2 flex gap-1.5 text-[10px] font-semibold text-muted">
                    <span className="rounded bg-surface px-1.5 py-0.5">5m</span>
                    <span className="rounded border border-brand-line bg-brand-soft px-1.5 py-0.5 text-brand">10m</span>
                    <span className="rounded bg-surface px-1.5 py-0.5">30m</span>
                  </div>
                </div>
                <div className="mt-3 text-sm font-bold">Push Contest Alerts</div>
                <div className="mt-2.5 flex items-center justify-between rounded-full bg-elevated px-3 py-1.5 text-[11px] font-bold">
                  <span className="inline-flex items-center gap-1.5 text-ink">
                    <span className="h-2 w-2 rounded-full bg-success" />
                    Tap to preview
                  </span>
                  <span className="text-brand">Remind</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
