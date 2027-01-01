import { AnimatePresence, motion } from 'motion/react';
import { EASE_OUT_EXPO } from '../MotionPrimitives';
import { PLATFORM_LABELS } from '../../data/adminData';
import { formatDateTime, initials } from '../../utils/adminFormat';

export default function AdminUserDrawer({ user, onClose }) {
  return (
    <AnimatePresence>
      {user && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-xs"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-lg flex-col border-l border-line bg-surface shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-line-soft p-5 sm:p-6">
              <div className="flex min-w-0 items-center gap-3.5">
                {user.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.displayName}
                    className="h-12 w-12 shrink-0 rounded-full border border-brand-line object-cover"
                  />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand-line bg-brand-soft text-sm font-extrabold text-brand">
                    {initials(user.displayName)}
                  </div>
                )}
                <div className="min-w-0">
                  <h2 className="truncate text-lg font-extrabold tracking-tight">{user.displayName}</h2>
                  <div className="truncate font-mono text-xs text-muted">
                    @{user.username} · ID #{user.id}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close user details"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-elevated text-xs font-bold text-ink transition hover:border-brand"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="col-span-2 rounded-xl border border-line-soft bg-bg p-3.5">
                  <div className="text-[10px] font-bold tracking-wider text-muted uppercase">Email Address</div>
                  <div className="mt-1 font-mono text-xs font-medium break-all text-ink">
                    {user.email || 'Not provided (Apple private / omitted)'}
                  </div>
                </div>

                <div className="rounded-xl border border-line-soft bg-bg p-3.5">
                  <div className="text-[10px] font-bold tracking-wider text-muted uppercase">College</div>
                  <div className="mt-1 font-semibold text-ink">{user.college || 'Pending'}</div>
                </div>

                <div className="rounded-xl border border-line-soft bg-bg p-3.5">
                  <div className="text-[10px] font-bold tracking-wider text-muted uppercase">Auth Providers</div>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {(user.authProviders || []).map((p) => (
                      <span
                        key={p}
                        className="rounded border border-brand-line bg-brand-soft px-1.5 py-0.5 text-[10px] font-bold text-brand-strong"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-line-soft bg-bg p-3.5">
                  <div className="text-[10px] font-bold tracking-wider text-muted uppercase">Joined</div>
                  <div className="tnum mt-1 font-semibold text-ink">{formatDateTime(user.createdAt)}</div>
                </div>

                <div className="rounded-xl border border-line-soft bg-bg p-3.5">
                  <div className="text-[10px] font-bold tracking-wider text-muted uppercase">Timezone &amp; Devices</div>
                  <div className="mt-1 font-semibold text-ink">
                    {user.timezone || 'UTC'} · <span className="tnum">{user.deviceCount || 0}</span> push
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-brand-line/60 bg-bg p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[11px] font-bold tracking-wider text-muted uppercase">Pulse Analytics</span>
                  <span className="text-[11px] font-semibold text-muted">
                    Last Sync: {formatDateTime(user.lastManualSync)}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2 text-center">
                  <div className="rounded-xl bg-surface p-2.5">
                    <div className="tnum text-base font-extrabold text-brand">
                      {Math.round(user.score || 0).toLocaleString()}
                    </div>
                    <div className="text-[10px] font-semibold text-muted">Pulse</div>
                  </div>
                  <div className="rounded-xl bg-surface p-2.5">
                    <div className="tnum text-base font-extrabold text-ink">
                      {(user.totalSolved || 0).toLocaleString()}
                    </div>
                    <div className="text-[10px] font-semibold text-muted">Solved</div>
                  </div>
                  <div className="rounded-xl bg-surface p-2.5">
                    <div className="tnum text-base font-extrabold text-success">{user.currentStreak || 0}d</div>
                    <div className="text-[10px] font-semibold text-muted">Streak</div>
                  </div>
                  <div className="rounded-xl bg-surface p-2.5">
                    <div className="tnum text-base font-extrabold text-ink">{user.totalContests || 0}</div>
                    <div className="text-[10px] font-semibold text-muted">Contests</div>
                  </div>
                </div>
                <div className="tnum mt-3 flex justify-between px-1 text-[11px] font-semibold">
                  <span className="text-success">Easy: {user.easySolved || 0}</span>
                  <span className="text-warning">Medium: {user.mediumSolved || 0}</span>
                  <span className="text-danger">Hard: {user.hardSolved || 0}</span>
                </div>
              </div>

              <div>
                <div className="mb-2.5 text-[11px] font-bold tracking-wider text-muted uppercase">
                  Linked Coding Platforms ({user.platforms?.length || 0})
                </div>
                {!user.platforms || user.platforms.length === 0 ? (
                  <div className="rounded-xl border border-line-soft bg-bg p-4 text-center text-xs text-muted">
                    No coding platforms linked yet.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {user.platforms.map((p) => (
                      <div key={p.platform} className="rounded-xl border border-line-soft bg-bg p-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <div className="text-xs font-bold text-ink">
                              {PLATFORM_LABELS[p.platform]?.name || p.platform}
                            </div>
                            <div className="font-mono text-xs text-brand-strong">@{p.handle}</div>
                          </div>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${
                              p.verified
                                ? 'border-success/35 bg-success-soft text-success'
                                : p.status === 'ERROR'
                                  ? 'border-danger/35 bg-danger/10 text-danger'
                                  : 'border-line bg-elevated text-muted'
                            }`}
                          >
                            {p.verified ? '✓ Verified' : p.status}
                          </span>
                        </div>

                        <div className="tnum mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted">
                          <span>Solved: <strong className="text-ink">{p.totalSolved ?? 0}</strong></span>
                          {p.rating != null && (
                            <span>Rating: <strong className="text-ink">{p.rating}</strong></span>
                          )}
                          {p.maxRating != null && (
                            <span>Max: <strong className="text-ink">{p.maxRating}</strong></span>
                          )}
                          <span>Contests: <strong className="text-ink">{p.contestsAttended ?? 0}</strong></span>
                        </div>

                        {p.lastError && (
                          <div className="mt-2 rounded-lg bg-danger/10 px-2.5 py-1.5 text-[11px] text-danger">
                            {p.lastError}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
