import { Activity, ArrowDownRight, ArrowUpRight, BarChart3, CircleDollarSign, Hash } from 'lucide-react'
import { Header } from './components/Header'
import { MetricCard } from './components/MetricCard'
import { PnLChart } from './components/PnLChart'
import { RecentPerformance } from './components/RecentPerformance'
import { mockDailyPerformance, mockStrategy } from './data/mockStrategy'
import { calculatePerformanceMetrics } from './utils/strategyMetrics'

const metrics = calculatePerformanceMetrics(mockDailyPerformance, mockStrategy)
const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})
const latestDate = mockDailyPerformance[mockDailyPerformance.length - 1]?.date
const periodLabel = latestDate
  ? `${new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(`${mockDailyPerformance[0].date}T00:00:00Z`))} — ${new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(`${latestDate}T00:00:00Z`))}`
  : 'No data'

function App() {
  const PnlIcon = metrics.totalPnl >= 0 ? ArrowUpRight : ArrowDownRight

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header strategy={mockStrategy} lastUpdated={new Date()} />

      <main className="mx-auto max-w-[1440px] px-5 pb-10 pt-7 sm:px-8 sm:pt-9 lg:px-12">
        <section className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs text-muted">Overview <span className="px-1.5 text-line">/</span> {mockStrategy.id}</p>
            <h2 className="mt-2 text-lg font-semibold tracking-tight text-ink">{mockStrategy.name}</h2>
            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
              <span>{mockStrategy.assetClass}</span>
              <span className="text-line">·</span>
              <span>Execution via {mockStrategy.executionEngine}</span>
              <span className="text-line">·</span>
              <span>Since {new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${mockStrategy.initialDate}T00:00:00Z`))}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 self-start rounded-md border border-line bg-panel px-3 py-2 text-[11px] text-muted sm:self-auto">
            <Activity size={14} className="text-accent" aria-hidden="true" />
            <span>Last 30 days</span>
            <span className="text-line">·</span>
            <span className="font-mono text-ink">{periodLabel}</span>
          </div>
        </section>

        <section aria-label="Strategy key performance indicators" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            label="Total PnL"
            value={`${metrics.totalPnl >= 0 ? '+' : ''}${currency.format(metrics.totalPnl)}`}
            detail="Since strategy inception"
            icon={CircleDollarSign}
            tone={metrics.totalPnl >= 0 ? 'positive' : 'negative'}
          />
          <MetricCard
            label="Daily PnL"
            value={`${metrics.dailyPnl >= 0 ? '+' : ''}${currency.format(metrics.dailyPnl)}`}
            detail="Most recent trading day"
            icon={metrics.dailyPnl >= 0 ? ArrowUpRight : ArrowDownRight}
            tone={metrics.dailyPnl >= 0 ? 'positive' : 'negative'}
          />
          <MetricCard
            label="Total Return"
            value={`${metrics.totalReturn >= 0 ? '+' : ''}${metrics.totalReturn.toFixed(2)}%`}
            detail={`On ${currency.format(mockStrategy.startingCapital)} starting capital`}
            icon={BarChart3}
            tone={metrics.totalReturn >= 0 ? 'positive' : 'negative'}
          />
          <MetricCard
            label="Total Trades"
            value={metrics.totalTrades.toLocaleString('en-US')}
            detail="Executed over 30 days"
            icon={Hash}
          />
        </section>

        <section className="mt-5 rounded-lg border border-line bg-panel">
          <div className="flex flex-col gap-3 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h3 className="text-sm font-semibold text-ink">Cumulative PnL</h3>
              <p className="mt-1 text-[11px] text-muted">Daily strategy performance, USD</p>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-muted">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-sm bg-positive" />
                Positive
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-sm bg-negative" />
                Negative
              </span>
              <span className="ml-1 border-l border-line pl-4 font-mono text-ink">
                <PnlIcon size={13} className={`mr-1 inline ${metrics.totalPnl >= 0 ? 'text-positive' : 'text-negative'}`} aria-hidden="true" />
                {currency.format(metrics.totalPnl)}
              </span>
            </div>
          </div>
          <div className="px-2 pb-4 pt-3 sm:px-5 sm:pt-5">
            <PnLChart records={mockDailyPerformance} />
          </div>
        </section>

        <section className="mt-5 rounded-lg border border-line bg-panel">
          <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
            <div>
              <h3 className="text-sm font-semibold text-ink">Recent performance</h3>
              <p className="mt-1 text-[11px] text-muted">Latest five trading days</p>
            </div>
            <span className="rounded border border-line px-2 py-1 font-mono text-[10px] text-muted">5 DAYS</span>
          </div>
          <RecentPerformance records={mockDailyPerformance} />
        </section>

        <footer className="mt-5 flex flex-col gap-2 border-t border-line pt-4 text-[10px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>Read-only performance view <span className="px-1 text-line">·</span> Mock data for prototype</span>
          <span className="font-mono">{metrics.profitableDays} / {metrics.totalDays} profitable days</span>
        </footer>
      </main>
    </div>
  )
}

export default App
