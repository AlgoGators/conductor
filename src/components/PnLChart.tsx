import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { DailyPnlRecord } from '../types/strategy'

interface PnLChartProps {
  records: DailyPnlRecord[]
}

interface ChartRecord extends DailyPnlRecord {
  positivePnl: number | null
  negativePnl: number | null
}

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

const compactCurrency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
  maximumFractionDigits: 1,
})

function formatDate(date: string, options: Intl.DateTimeFormatOptions = {}) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
    ...options,
  }).format(new Date(`${date}T00:00:00Z`))
}

interface TooltipProps {
  active?: boolean
  payload?: Array<{ payload: ChartRecord }>
}

function ChartTooltip({ active, payload }: TooltipProps) {
  const record = payload?.[0]?.payload
  if (!active || !record) return null

  return (
    <div className="rounded-md border border-line bg-panel-raised px-3 py-2.5 shadow-xl">
      <p className="text-[11px] text-muted">{formatDate(record.date, { year: 'numeric' })}</p>
      <p className={`mt-1 font-mono text-sm font-medium ${record.cumulativePnl >= 0 ? 'text-positive' : 'text-negative'}`}>
        {currency.format(record.cumulativePnl)}
      </p>
      <p className="mt-1 text-[10px] text-muted">Cumulative PnL</p>
    </div>
  )
}

export function PnLChart({ records }: PnLChartProps) {
  const chartData: ChartRecord[] = records.map((record) => ({
    ...record,
    positivePnl: record.cumulativePnl >= 0 ? record.cumulativePnl : null,
    negativePnl: record.cumulativePnl < 0 ? record.cumulativePnl : null,
  }))

  return (
    <div className="h-[300px] w-full sm:h-[350px]" role="img" aria-label="Cumulative PnL over the last 30 days">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="var(--line)" strokeDasharray="3 5" />
          <XAxis
            dataKey="date"
            tickFormatter={(date: string) => formatDate(date)}
            tickLine={false}
            axisLine={false}
            minTickGap={32}
            tick={{ fill: 'var(--muted)', fontSize: 11 }}
            dy={10}
          />
          <YAxis
            tickFormatter={(value: number) => compactCurrency.format(value)}
            tickLine={false}
            axisLine={false}
            width={58}
            tick={{ fill: 'var(--muted)', fontSize: 10 }}
          />
          <Tooltip content={<ChartTooltip />} cursor={{ stroke: 'var(--muted)', strokeDasharray: '3 4' }} />
          <ReferenceLine y={0} stroke="var(--muted)" strokeOpacity={0.65} />
          <Area
            type="monotone"
            dataKey="positivePnl"
            name="Cumulative PnL"
            stroke="var(--positive)"
            strokeWidth={2}
            fill="var(--positive)"
            fillOpacity={0.1}
            connectNulls
            baseValue={0}
            activeDot={{ r: 4, fill: 'var(--positive)', stroke: 'var(--panel)' }}
            isAnimationActive={false}
          />
          <Area
            type="monotone"
            dataKey="negativePnl"
            name="Cumulative PnL"
            stroke="var(--negative)"
            strokeWidth={2}
            fill="var(--negative)"
            fillOpacity={0.1}
            connectNulls
            baseValue={0}
            activeDot={{ r: 4, fill: 'var(--negative)', stroke: 'var(--panel)' }}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
