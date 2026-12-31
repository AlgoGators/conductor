import { Activity, ChevronDown, Clock3 } from 'lucide-react'
import type { StrategyMetadata } from '../types/strategy'

interface HeaderProps {
  strategy: StrategyMetadata
  lastUpdated: Date
}

export function Header({ strategy, lastUpdated }: HeaderProps) {
  const updatedAt = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  }).format(lastUpdated)

  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-panel-raised text-accent">
            <Activity size={19} strokeWidth={1.8} aria-hidden="true" />
          </div>
          <div className="border-r border-line pr-4">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-muted">ALGO GATORS</p>
            <h1 className="mt-0.5 text-xl font-semibold tracking-tight text-ink">Conductor</h1>
          </div>
          <div className="hidden pl-1 sm:block">
            <span className="text-xs text-muted">Strategy monitor</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-5">
          <label className="relative flex min-w-0 items-center gap-3 rounded-md border border-line bg-panel px-3 py-2">
            <span className="min-w-0">
              <span className="block text-[10px] uppercase tracking-wider text-muted">Active strategy</span>
              <select
                aria-label="Selected strategy"
                disabled
                value={strategy.id}
                className="w-full appearance-none bg-transparent font-mono text-xs font-medium text-ink opacity-100 outline-none"
              >
                <option value={strategy.id}>{strategy.name}</option>
              </select>
            </span>
            <ChevronDown size={14} className="shrink-0 text-muted" aria-hidden="true" />
          </label>

          <div className="flex items-center gap-2 rounded-full border border-positive/20 bg-positive/5 px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-positive" />
            <span className="text-xs font-medium text-positive">{strategy.status}</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-muted">
            <Clock3 size={14} aria-hidden="true" />
            <span className="hidden sm:inline">Updated</span>
            <span className="font-mono text-[11px] text-ink">{updatedAt}</span>
          </div>
        </div>
      </div>
    </header>
  )
}
