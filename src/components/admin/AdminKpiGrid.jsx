export default function AdminKpiGrid({ summary }) {
  const onboardPct = summary.totalUsers > 0 ? Math.round((summary.onboardedUsers / summary.totalUsers) * 100) : 0;

  return (
    <section className="grid grid-cols-2 gap-3.5 lg:grid-cols-4" aria-label="Overview metrics">
      <div className="rounded-2xl border border-line bg-surface p-4">
        <div className="text-[11px] font-bold tracking-wider text-muted uppercase">Total Users</div>
        <div className="mt-2 flex items-baseline justify-between gap-2">
          <span className="tnum text-2xl font-extrabold tracking-tight sm:text-3xl">{summary.totalUsers}</span>
          <span className="tnum text-xs font-semibold text-success">+{summary.newLast7Days} (7d)</span>
        </div>
        <div className="mt-1 text-[11px] text-muted">
          {summary.googleUsers} Google · {summary.appleUsers} Apple
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-surface p-4">
        <div className="text-[11px] font-bold tracking-wider text-muted uppercase">Onboarded</div>
        <div className="mt-2 flex items-baseline justify-between gap-2">
          <span className="tnum text-2xl font-extrabold tracking-tight sm:text-3xl">{summary.onboardedUsers}</span>
          <span className="tnum text-xs font-semibold text-brand">{onboardPct}%</span>
        </div>
        <div className="mt-1 text-[11px] text-muted">Completed name &amp; college</div>
      </div>

      <div className="rounded-2xl border border-line bg-surface p-4">
        <div className="text-[11px] font-bold tracking-wider text-muted uppercase">Verified Handles</div>
        <div className="mt-2 flex items-baseline justify-between gap-2">
          <span className="tnum text-2xl font-extrabold tracking-tight sm:text-3xl">
            {summary.totalVerifiedAccounts}
          </span>
          <span className="tnum text-xs font-semibold text-muted">/ {summary.totalLinkedAccounts} linked</span>
        </div>
        <div className="mt-1 text-[11px] text-muted">Across 6 coding platforms</div>
      </div>

      <div className="rounded-2xl border border-line bg-surface p-4">
        <div className="text-[11px] font-bold tracking-wider text-muted uppercase">Colleges</div>
        <div className="mt-2 flex items-baseline justify-between gap-2">
          <span className="tnum text-2xl font-extrabold tracking-tight sm:text-3xl">{summary.collegesCount}</span>
          <span className="text-xs font-semibold text-cyan">Active</span>
        </div>
        <div className="mt-1 text-[11px] text-muted">Unique campuses represented</div>
      </div>
    </section>
  );
}
