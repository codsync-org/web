import { useState } from 'react';
import { motion } from 'motion/react';
import { FeatureIcon } from './Icons';
import SectionHeader from './SectionHeader';
import { AnimatedNumber, EASE_OUT_EXPO, StaggerContainer, StaggerItem } from './MotionPrimitives';
import { useApp } from '../context/AppContext';

const CURVE_DATA = {
  Codeforces: {
    rating: '1,948',
    max: '1,984',
    path: 'M 4 64 C 34 58, 52 50, 82 52 C 110 54, 134 26, 166 30 C 194 34, 214 14, 236 10',
    endY: 10,
    color: '#60a5fa',
  },
  LeetCode: {
    rating: '2,018',
    max: '2,044',
    path: 'M 4 68 C 40 62, 68 48, 98 44 C 130 40, 152 28, 184 22 C 206 18, 222 14, 236 11',
    endY: 11,
    color: '#ffa116',
  },
  AtCoder: {
    rating: '1,462',
    max: '1,510',
    path: 'M 4 66 C 36 60, 62 54, 92 48 C 122 42, 150 38, 180 28 C 204 20, 220 18, 236 14',
    endY: 14,
    color: '#00b8a3',
  },
};

const LEADERBOARD_DATA = {
  College: [
    { rank: 1, name: 'Aarav Sharma', sub: 'Chandigarh Univ', score: '2,390' },
    { rank: 2, name: 'Priya Nair', sub: 'Chandigarh Univ', score: '2,265' },
    { rank: 3, name: 'Mohit Kumar', sub: 'Chandigarh Univ', score: '2,140', highlight: true },
  ],
  Global: [
    { rank: 1, name: 'Rohan Verma', sub: 'IIT Bombay', score: '2,810' },
    { rank: 2, name: 'Ananya Gupta', sub: 'IIIT Hyderabad', score: '2,745' },
    { rank: 3, name: 'Kabir Mehta', sub: 'NIT Trichy', score: '2,690' },
  ],
};

export default function FeaturesBento() {
  const { showToast } = useApp();
  const [alertWindow, setAlertWindow] = useState('10m');
  const [curvePlatform, setCurvePlatform] = useState('Codeforces');
  const [boardScope, setBoardScope] = useState('College');
  const [syncCooldown, setSyncCooldown] = useState(false);

  const activeCurve = CURVE_DATA[curvePlatform];

  const handleDemoSync = () => {
    setSyncCooldown(true);
    showToast('Demo preview: All verified platforms synced! Real app uses a 10-minute cooldown.');
    setTimeout(() => setSyncCooldown(false), 3200);
  };

  return (
    <section id="features" className="border-t border-line-soft py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="01"
          eyebrow="Core Capabilities"
          title="Built for"
          accent="competitive"
          titleEnd="programmers."
          description="Interactive analytics, verified college rankings, and smart contest alerts — unified across six coding platforms with zero spreadsheets."
          meta={
            <>
              <span className="rounded-full border border-brand-line bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-strong">
                6 Platforms
              </span>
              <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-muted">
                Live Sync
              </span>
            </>
          }
        />

        <StaggerContainer className="grid grid-cols-1 gap-5 md:grid-cols-6" stagger={0.07}>
          {/* Card 1: Unified Pulse Score (Wide 4 cols on md+) */}
          <StaggerItem className="md:col-span-4" y={24}>
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="flex h-full flex-col justify-between gap-6 overflow-hidden rounded-[22px] border border-line bg-surface p-6 transition-colors hover:border-brand-line sm:flex-row sm:items-center sm:p-7"
            >
              <div className="max-w-sm">
                <div className="mb-3.5 grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand">
                  <FeatureIcon name="pulse" />
                </div>
                <h3 className="mb-2 text-xl font-bold">Unified Pulse Score</h3>
                <p className="text-sm leading-relaxed text-muted">
                  Combine solved counts, difficulty weights, daily streaks, and contest ratings across all six platforms
                  into one living score.
                </p>
              </div>

              {/* Embedded animated mini Pulse widget */}
              <div className="w-full shrink-0 rounded-2xl border border-brand-line/40 bg-elevated/75 p-4 sm:w-64">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-muted">Pulse Score</span>
                  <span className="rounded-full bg-success-soft px-2 py-0.5 text-[10px] font-bold text-success">
                    ▲ +84 wk
                  </span>
                </div>
                <div className="mt-1 text-3xl font-extrabold tracking-tight text-ink">
                  <AnimatedNumber value={2140} />
                </div>
                <div className="mt-3 space-y-2 text-[11px] font-semibold">
                  {[
                    { label: 'Easy 482', w: '76%', cls: 'bg-success' },
                    { label: 'Med 614', w: '84%', cls: 'bg-warning' },
                    { label: 'Hard 188', w: '46%', cls: 'bg-danger' },
                  ].map((b) => (
                    <div key={b.label} className="flex items-center gap-2">
                      <span className="w-16 shrink-0 text-muted">{b.label}</span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: b.w }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
                          className={`h-full rounded-full ${b.cls}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          </StaggerItem>

          {/* Card 2: Interactive Contest Radar & Alerts (2 cols) */}
          <StaggerItem className="md:col-span-2" y={24}>
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="flex h-full flex-col justify-between rounded-[22px] border border-line bg-surface p-6 transition-colors hover:border-brand-line"
            >
              <div>
                <div className="mb-3.5 grid h-11 w-11 place-items-center rounded-xl bg-success-soft text-success">
                  <FeatureIcon name="contests" />
                </div>
                <h3 className="mb-2 text-lg font-bold">Contest Radar &amp; Alerts</h3>
                <p className="text-sm text-muted">
                  Choose 5m, 10m, or 30m push reminders and register straight from contest details.
                </p>
              </div>

              <div className="mt-5 rounded-2xl border border-line-soft bg-elevated/75 p-3.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-cyan">Weekly Contest 432</span>
                  <span className="text-success">Alert active</span>
                </div>
                <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                  {['5m', '10m', '30m'].map((opt) => {
                    const active = alertWindow === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAlertWindow(opt)}
                        className={`relative rounded-lg py-1.5 text-xs font-bold transition ${
                          active ? 'text-[#121214]' : 'bg-surface text-muted hover:text-ink'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="bento-alert-pill"
                            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                            className="absolute inset-0 rounded-lg bg-brand"
                          />
                        )}
                        <span className="relative z-10">{opt} before</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.article>
          </StaggerItem>

          {/* Card 3: Interactive Rating Curves (3 cols) */}
          <StaggerItem className="md:col-span-3" y={24}>
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="flex h-full flex-col justify-between rounded-[22px] border border-line bg-surface p-6 transition-colors hover:border-brand-line"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand">
                    <FeatureIcon name="analytics" />
                  </div>
                  <h3 className="mb-1.5 text-lg font-bold">Smooth Rating Curves</h3>
                  <p className="max-w-sm text-sm text-muted">
                    Swap across platforms seamlessly to view current and peak ratings alongside your 6-month heatmap.
                  </p>
                </div>

                {/* Interactive platform switcher */}
                <div className="flex gap-1 rounded-full border border-line bg-elevated p-1">
                  {Object.keys(CURVE_DATA).map((p) => {
                    const selected = p === curvePlatform;
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setCurvePlatform(p)}
                        className={`relative rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                          selected ? 'text-[#121214]' : 'text-muted hover:text-ink'
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId="bento-curve-pill"
                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                            className="absolute inset-0 rounded-full bg-brand"
                          />
                        )}
                        <span className="relative z-10">{p}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-line-soft bg-elevated/65 p-4">
                <div className="mb-2 flex items-baseline justify-between">
                  <div className="flex items-baseline gap-2.5">
                    <span className="tnum text-2xl font-extrabold">{activeCurve.rating}</span>
                    <span className="text-xs font-semibold text-muted">Current</span>
                  </div>
                  <span className="tnum text-xs font-bold text-success">Max {activeCurve.max}</span>
                </div>
                <svg viewBox="0 0 240 74" className="h-20 w-full overflow-visible">
                  <motion.path
                    key={curvePlatform}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
                    d={activeCurve.path}
                    fill="none"
                    stroke={activeCurve.color}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle cx="236" cy={activeCurve.endY} r="4.5" fill={activeCurve.color} />
                </svg>
              </div>
            </motion.article>
          </StaggerItem>

          {/* Card 4: Global & College Leaderboards (3 cols) */}
          <StaggerItem className="md:col-span-3" y={24}>
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="flex h-full flex-col justify-between rounded-[22px] border border-line bg-surface p-6 transition-colors hover:border-brand-line"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-success-soft text-success">
                    <FeatureIcon name="leaderboard" />
                  </div>
                  <h3 className="mb-1.5 text-lg font-bold">Global &amp; College Ranks</h3>
                  <p className="max-w-sm text-sm text-muted">
                    Tap any ranked coder to inspect their verified stats, or filter directly to your campus.
                  </p>
                </div>

                <div className="flex gap-1 rounded-full border border-line bg-elevated p-1">
                  {['College', 'Global'].map((scope) => {
                    const selected = scope === boardScope;
                    return (
                      <button
                        key={scope}
                        type="button"
                        onClick={() => setBoardScope(scope)}
                        className={`relative rounded-full px-3 py-1 text-[11px] font-bold transition ${
                          selected ? 'text-[#121214]' : 'text-muted hover:text-ink'
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId="bento-board-pill"
                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                            className="absolute inset-0 rounded-full bg-brand"
                          />
                        )}
                        <span className="relative z-10">{scope}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 space-y-2">
                {LEADERBOARD_DATA[boardScope].map((row) => (
                  <motion.div
                    key={`${boardScope}-${row.rank}`}
                    initial={{ opacity: 0.4, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                    className={`relative flex items-center justify-between overflow-hidden rounded-xl border px-3.5 py-2.5 text-xs ${
                      row.highlight
                        ? 'border-brand-line bg-brand-soft/60'
                        : 'border-line-soft bg-elevated/70'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-14 text-3xl font-black text-ink/[0.05] select-none"
                    >
                      #{row.rank}
                    </span>
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`grid h-6 w-6 place-items-center rounded-full text-[11px] font-extrabold ${
                          row.rank === 1
                            ? 'bg-[#ffd166]/20 text-[#ffd166]'
                            : row.rank === 2
                              ? 'bg-slate-300/20 text-slate-300'
                              : 'bg-brand-soft text-brand'
                        }`}
                      >
                        {row.rank}
                      </span>
                      <div>
                        <div className="font-bold text-ink">{row.name}</div>
                        <div className="text-[10px] text-muted">{row.sub}</div>
                      </div>
                    </div>
                    <span className="tnum font-extrabold text-brand">{row.score}</span>
                  </motion.div>
                ))}
              </div>
            </motion.article>
          </StaggerItem>

          {/* Card 5: One-Time Verification (3 cols) */}
          <StaggerItem className="md:col-span-3" y={24}>
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="flex h-full flex-col justify-between gap-4 rounded-[22px] border border-line bg-surface p-6 transition-colors hover:border-brand-line sm:flex-row sm:items-center"
            >
              <div>
                <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-success-soft text-success">
                  <FeatureIcon name="verify" />
                </div>
                <h3 className="mb-1.5 text-lg font-bold">Authentic Verified Handles</h3>
                <p className="text-sm text-muted">
                  Only verified accounts appear on dashboards and leaderboards. Unverified profiles remain private.
                </p>
              </div>
              <div className="shrink-0 rounded-2xl border border-success/35 bg-success-soft/50 px-4 py-3 text-center">
                <div className="text-[10px] font-bold tracking-wider text-success uppercase">Verified ✓</div>
                <div className="mt-1 font-mono text-sm font-extrabold tracking-widest text-ink">cs7k4q2m</div>
              </div>
            </motion.article>
          </StaggerItem>

          {/* Card 6: Smart Sync & Cooldown (3 cols) */}
          <StaggerItem className="md:col-span-3" y={24}>
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="flex h-full flex-col justify-between gap-4 rounded-[22px] border border-line bg-surface p-6 transition-colors hover:border-brand-line sm:flex-row sm:items-center"
            >
              <div>
                <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand">
                  <FeatureIcon name="sync" />
                </div>
                <h3 className="mb-1.5 text-lg font-bold">10-Min Smart Sync &amp; Themes</h3>
                <p className="text-sm text-muted">
                  Refresh every verified platform in one tap, backed by automatic 6-hour sync and dark/light themes.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDemoSync}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-brand-line bg-brand-soft px-4 py-3 text-xs font-bold text-brand-strong transition hover:bg-brand hover:text-[#121214]"
              >
                <motion.svg
                  animate={syncCooldown ? { rotate: 360 } : { rotate: 0 }}
                  transition={{ duration: 0.9, repeat: syncCooldown ? Infinity : 0, ease: 'linear' }}
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                >
                  <path d="M21 12a9 9 0 0 1-15.5 6.2L3 16M3 12a9 9 0 0 1 15.5-6.2L21 8" />
                </motion.svg>
                <span>{syncCooldown ? '10:00 timer' : 'Try Sync'}</span>
              </button>
            </motion.article>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
