export default function AdminCollegesTable({ colleges }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="border-b border-line-soft px-5 py-3.5 text-xs font-semibold text-muted">
        <strong className="tnum text-ink">{colleges.length}</strong> college groups across registered users
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-left">
          <thead>
            <tr className="border-b border-line-soft bg-elevated/45 text-[11px] font-bold tracking-wider text-muted uppercase">
              <th className="py-3 pr-4 pl-5">College Name</th>
              <th className="px-4 py-3 text-right">Users</th>
              <th className="px-4 py-3 text-right">Verified Handles</th>
              <th className="px-4 py-3 text-right">Total Solved</th>
              <th className="py-3 pr-5 pl-4 text-right">Avg Pulse Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line-soft text-[13px]">
            {colleges.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center text-sm text-muted">
                  No matching colleges found.
                </td>
              </tr>
            ) : (
              colleges.map((c) => (
                <tr key={c.name} className="transition-colors hover:bg-elevated/40">
                  <td className="py-3.5 pr-4 pl-5 font-semibold text-ink">{c.name}</td>
                  <td className="tnum px-4 py-3.5 text-right font-bold text-ink">{c.users}</td>
                  <td className="tnum px-4 py-3.5 text-right font-semibold text-success">{c.verifiedHandles}</td>
                  <td className="tnum px-4 py-3.5 text-right font-semibold text-ink">
                    {c.totalSolved.toLocaleString()}
                  </td>
                  <td className="tnum py-3.5 pr-5 pl-4 text-right font-extrabold text-brand">
                    {Math.round(c.scoreSum / c.users).toLocaleString()}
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
