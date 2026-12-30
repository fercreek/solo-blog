// Dated snapshot of the agent system. The numbers are measured on the local
// machine (the repos behind them are private) and committed by hand, so the
// page always shows the date and the home teaser hides them once they go stale.
// Same day and same numbers as the GitHub profile (github.com/fercreek). guardrails: hook programs that run before a tool.
export const systemSnapshot = {
  takenOn: '2026-12-30',
  staleAfterDays: 30,
  agents: 47,
  skills: 182,
  guardrails: 34,
  lessons: 1148,
};

export const isSnapshotStale = (now = new Date()) => {
  const taken = new Date(`${systemSnapshot.takenOn}T00:00:00Z`);
  const days = (now.getTime() - taken.getTime()) / 86400000;
  return days > systemSnapshot.staleAfterDays;
};

export const snapshotDateLabel = (language) =>
  new Date(`${systemSnapshot.takenOn}T00:00:00Z`).toLocaleDateString(
    language === 'es' ? 'es-MX' : 'en-US',
    { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' },
  );
