import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import type { DailyPnlRecord } from '../types/strategy'

interface RecentPerformanceProps {
  records: DailyPnlRecord[]
}

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

function displayDate(date: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`))
}

export function RecentPerformance({ records }: RecentPerformanceProps) {
  const recentRecords = [...records].slice(-5).reverse()

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[600px] border-collapse text-left">
        <thead>
          <tr className="border-b border-line text-[10px] uppercase tracking-[0.12em] text-muted">
            <th className="px-5 py-3 font-medium">Date</th>
            <th className="px-5 py-3 text-right font-medium">Daily PnL</th>
            <th className="px-5 py-3 text-right font-medium">Cumulative PnL</th>
            <th className="px-5 py-3 text-right font-medium">Trades</th>
          </tr>
        </thead>
        <tbody>
          {recentRecords.map((record) => {
            const isPositive = record.dailyPnl >= 0
            const PnlIcon = isPositive ? ArrowUpRight : ArrowDownRight

            return (
              <tr key={record.date} className="border-b border-line/70 last:border-0">
                <td className="whitespace-nowrap px-5 py-3.5 text-xs text-ink">{displayDate(record.date)}</td>
                <td className={`whitespace-nowrap px-5 py-3.5 text-right font-mono text-xs ${isPositive ? 'text-positive' : 'text-negative'}`}>
                  <span className="inline-flex items-center justify-end gap-1">
                    <PnlIcon size={13} aria-hidden="true" />
                    {currency.format(record.dailyPnl)}
                  </span>
                </td>
                <td className={`whitespace-nowrap px-5 py-3.5 text-right font-mono text-xs ${record.cumulativePnl >= 0 ? 'text-ink' : 'text-negative'}`}>
                  {currency.format(record.cumulativePnl)}
                </td>
                <td className="px-5 py-3.5 text-right font-mono text-xs text-muted">{record.trades}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
