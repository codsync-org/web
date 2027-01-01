import { PLATFORM_LABELS } from '../../data/adminData';
import { formatDate, initials } from '../../utils/adminFormat';

export default function AdminUsersTable({ users, totalUsers, onSelectUser }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line-soft px-5 py-3.5">
        <div className="text-xs font-semibold text-muted">
          Showing <strong className="tnum text-ink">{users.length}</strong> of{' '}
          <strong className="tnum text-ink">{totalUsers}</strong> registered users
        </div>
        <div className="hidden text-[11px] text-muted sm:block">Click any row for full account details</div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse text-left">
          <thead>
            <tr className="border-b border-line-soft bg-elevated/45 text-[11px] font-bold tracking-wider text-muted uppercase">
              <th className="py-3 pr-4 pl-5">User</th>
              <th className="px-4 py-3">Email &amp; Auth</th>
              <th className="px-4 py-3">College</th>
              <th className="px-4 py-3">Linked Platforms</th>
              <th className="px-4 py-3 text-right">Pulse</th>
              <th className="px-4 py-3 text-right">Solved</th>
              <th className="py-3 pr-5 pl-4 text-right">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line-soft text-[13px]">
            {users.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-5 py-12 text-center text-sm text-muted">
                  No registered users match your current search or filters.
                </td>
              </tr>
            ) : (
              users.map((u) => (
                <tr
                  key={u.id}
                  onClick={() => onSelectUser(u)}
                  className="cursor-pointer transition-colors hover:bg-elevated/45"
                >
                  <td className="py-3.5 pr-4 pl-5 align-middle">
                    <div className="flex items-center gap-3">
                      {u.avatarUrl ? (
                        <img
                          src={u.avatarUrl}
                          alt={u.displayName}
                          className="h-9 w-9 shrink-0 rounded-full border border-line object-cover"
                        />
                      ) : (
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-line bg-brand-soft text-xs font-extrabold text-brand">
                          {initials(u.displayName)}
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="truncate font-bold text-ink">{u.displayName}</div>
                        <div className="truncate font-mono text-[11px] text-muted">@{u.username}</div>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3.5 align-middle">
                    <div className="max-w-[210px] truncate text-xs font-medium text-ink" title={u.email || ''}>
                      {u.email || <span className="text-muted">Private / None</span>}
                    </div>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {(u.authProviders || []).map((prov) => (
                        <span
                          key={prov}
                          className="rounded border border-line bg-elevated px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-muted uppercase"
                        >
                          {prov}
                        </span>
                      ))}
                    </div>
                  </td>

                  <td className="px-4 py-3.5 align-middle">
                    {u.college ? (
                      <div className="max-w-[180px] truncate text-xs font-medium text-ink" title={u.college}>
                        {u.college}
                      </div>
                    ) : (
                      <span className="inline-flex rounded-full border border-brand-line bg-brand-soft px-2 py-0.5 text-[10px] font-bold text-brand-strong">
                        Onboarding pending
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-3.5 align-middle">
                    {!u.platforms || u.platforms.length === 0 ? (
                      <span className="text-xs text-muted">None linked</span>
                    ) : (
                      <div className="flex flex-wrap gap-1.5">
                        {u.platforms.map((p) => {
                          const meta = PLATFORM_LABELS[p.platform] || { short: p.platform };
                          return (
                            <span
                              key={p.platform}
                              title={`${p.platform}: @${p.handle} (${p.verified ? 'Verified' : p.status})`}
                              className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-bold ${
                                p.verified
                                  ? 'border-success/35 bg-success-soft text-success'
                                  : 'border-line bg-elevated text-muted'
                              }`}
                            >
                              <span>{meta.short}</span>
                              {p.verified && <span>✓</span>}
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </td>

                  <td className="tnum px-4 py-3.5 text-right align-middle font-extrabold text-brand">
                    {Math.round(u.score || 0).toLocaleString()}
                  </td>

                  <td className="tnum px-4 py-3.5 text-right align-middle font-semibold text-ink">
                    {(u.totalSolved || 0).toLocaleString()}
                  </td>

                  <td className="tnum py-3.5 pr-5 pl-4 text-right align-middle text-xs whitespace-nowrap text-muted">
                    {formatDate(u.createdAt)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
