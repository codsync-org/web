export function initials(name) {
  if (!name) return 'CS';
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function formatDateTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function exportUsersToCsv(rows) {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const head = [
    'ID',
    'Display Name',
    'Username',
    'Email',
    'College',
    'Auth Providers',
    'Onboarding',
    'Pulse Score',
    'Total Solved',
    'Verified Handles',
    'Joined At',
  ];
  const lines = [head.map(esc).join(',')];
  for (const u of rows) {
    lines.push(
      [
        u.id,
        u.displayName,
        u.username,
        u.email || '',
        u.college || '',
        (u.authProviders || []).join('+'),
        u.onboardingCompleted ? 'Completed' : 'Pending',
        Math.round(u.score || 0),
        u.totalSolved || 0,
        u.verifiedAccounts || 0,
        u.createdAt || '',
      ]
        .map(esc)
        .join(',')
    );
  }
  const csv = lines.join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `codsync-users-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
