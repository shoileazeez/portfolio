import type { AgentRun } from '@/lib/queries'
import { formatDate, formatTime } from '@/lib/format'

function RunStatus({ status }: { status: string }) {
  const ok = status === 'success'
  return (
    <span
      className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-xs ${
        ok ? 'bg-success/15 text-success' : 'bg-destructive/15 text-destructive'
      }`}
    >
      {ok ? 'ok' : 'failed'}
    </span>
  )
}

export function RunLog({ runs }: { runs: AgentRun[] }) {
  return (
    <aside
      aria-label="Recent autonomous agent runs"
      className="reveal-late overflow-hidden rounded-2xl border border-console-border bg-console text-console-foreground shadow-[0_24px_60px_-30px_rgba(0,0,0,0.55)]"
    >
      <div className="flex items-center justify-between border-b border-console-border px-5 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-console-muted">
        <span className="inline-flex items-center gap-2 text-console-foreground">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
          </span>
          agent-run.log
        </span>
        <span>{runs.length} runs</span>
      </div>

      {runs.length === 0 ? (
        <p className="px-5 py-10 text-sm text-console-muted">No runs recorded yet.</p>
      ) : (
        <ul className="divide-y divide-console-border">
          {runs.map((run) => (
            <li key={run.id} className="px-5 py-4">
              <div className="flex items-start justify-between gap-4">
                <p className="text-sm leading-relaxed text-console-foreground/90">{run.summary ?? 'Run completed.'}</p>
                <RunStatus status={run.status} />
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-console-muted">
                <span>
                  {formatDate(run.ran_at)} · {formatTime(run.ran_at)}
                </span>
                <span>
                  {run.pr_links?.length ?? 0} PR{(run.pr_links?.length ?? 0) === 1 ? '' : 's'}
                </span>
                <span>
                  {run.jira_links?.length ?? 0} ticket{(run.jira_links?.length ?? 0) === 1 ? '' : 's'}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="flex items-center justify-between border-t border-console-border px-5 py-3.5 font-mono text-xs text-console-muted">
        <span>schedule · nightly 20:00 UTC</span>
        <span className="text-console-foreground">
          autonomy <span className="animate-cursor text-primary">▌</span>
        </span>
      </div>
    </aside>
  )
}
