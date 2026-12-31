import type { LucideIcon } from 'lucide-react'

interface MetricCardProps {
  label: string
  value: string
  detail: string
  icon: LucideIcon
  tone?: 'positive' | 'negative' | 'neutral'
}

export function MetricCard({
  label,
  value,
  detail,
  icon: Icon,
  tone = 'neutral',
}: MetricCardProps) {
  const valueTone = tone === 'positive'
    ? 'text-positive'
    : tone === 'negative'
      ? 'text-negative'
      : 'text-ink'
  const iconTone = tone === 'positive'
    ? 'text-positive'
    : tone === 'negative'
      ? 'text-negative'
      : 'text-muted'

  return (
    <article className="rounded-lg border border-line bg-panel p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-medium text-muted">{label}</p>
        <Icon size={16} strokeWidth={1.7} className={iconTone} aria-hidden="true" />
      </div>
      <p className={`mt-4 font-mono text-[1.55rem] font-medium tracking-tight sm:text-[1.7rem] ${valueTone}`}>
        {value}
      </p>
      <p className="mt-1.5 text-[11px] text-muted">{detail}</p>
    </article>
  )
}
