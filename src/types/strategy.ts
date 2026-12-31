export type StrategyStatus = 'Running' | 'Paused' | 'Stopped'

export interface StrategyMetadata {
  name: string
  id: string
  status: StrategyStatus
  assetClass: string
  executionEngine: string
  startingCapital: number
  initialDate: string
}

export interface DailyPnlRecord {
  date: string
  dailyPnl: number
  cumulativePnl: number
  trades: number
}

export interface StrategyPerformanceMetrics {
  totalPnl: number
  dailyPnl: number
  totalReturn: number
  totalTrades: number
  profitableDays: number
  totalDays: number
}
