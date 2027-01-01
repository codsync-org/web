import { PLATFORM_LABELS } from '../../data/adminData';

export default function AdminPlatformsView({ platformSummary, platformHandles, onSelectUser }) {
  return (
    <div className="space-y-5">
      <section className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
        {platformSummary.map((p) => (
          <div key={p.key} className="rounded-2xl border border-line bg-surface p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-ink">{p.name}</span>
              <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
            </div>
            <div className="tnum mt-2 text-2xl font-extrabold">{p.linked}</div>
            <div className="mt-1 text-[11px] text-muted">
              <span className="font-semibold text-success">{p.verified} verified</span>
              {p.errors > 0 ? <span className="text-danger"> · {p.errors} err</span> : null}
            </div>
          </div>
        ))}
      </section>

      <section className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="border-b border-line-soft px-5 py-3.5 text-xs font-semibold text-muted">
          <strong className="tnum text-ink">{platformHandles.length}</strong> linked platform accounts
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line-soft bg-elevated/45 text-[11px] font-bold tracking-wider text-muted uppercase">
                <th className="py-3 pr-4 pl-5">Platform</th>
                <th className="px-4 py-3">Handle</th>
                <th className="px-4 py-3">Owner</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Rating</th>
                <th className="py-3 pr-5 pl-4 text-right">Solved</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line-soft text-[13px]">
              {platformHandles.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-sm text-muted">
                    No matching platform handles found.
                  </td>
                </tr>
              ) : (
                platformHandles.map(({ user: u, account: p }, idx) => (
                  <tr
                    key={`${u.id}-${p.platform}-${idx}`}
                    onClick={() => onSelectUser(u)}
                    className="cursor-pointer transition-colors hover:bg-elevated/40"
                  >
                    <td className="py-3 pr-4 pl-5 font-semibold text-ink">
                      {PLATFORM_LABELS[p.platform]?.name || p.platform}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-brand-strong">@{p.handle}</td>
                    <td className="px-4 py-3 text-xs">
                      <span className="font-semibold text-ink">{u.displayName}</span>{' '}
                      <span className="text-muted">(@{u.username})</span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                          p.verified
                            ? 'border-success/35 bg-success-soft text-success'
                            : p.status === 'ERROR'
                              ? 'border-danger/35 bg-danger/10 text-danger'
                              : 'border-line bg-elevated text-muted'
                        }`}
                      >
                        {p.verified ? '✓ Verified' : p.status}
                      </span>
                    </td>
                    <td className="tnum px-4 py-3 text-right font-semibold text-ink">
                      {p.rating ? p.rating.toLocaleString() : '—'}
                    </td>
                    <td className="tnum py-3 pr-5 pl-4 text-right font-semibold text-ink">
                      {(p.totalSolved || 0).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
