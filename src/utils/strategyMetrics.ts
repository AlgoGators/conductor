import type {
  DailyPnlRecord,
  StrategyMetadata,
  StrategyPerformanceMetrics,
} from '../types/strategy'

export function calculatePerformanceMetrics(
  records: DailyPnlRecord[],
  strategy: StrategyMetadata,
): StrategyPerformanceMetrics {
  const lastRecord = records[records.length - 1]
  const totalPnl = lastRecord?.cumulativePnl ?? 0

  return {
    totalPnl,
    dailyPnl: lastRecord?.dailyPnl ?? 0,
    totalReturn: strategy.startingCapital === 0
      ? 0
      : (totalPnl / strategy.startingCapital) * 100,
    totalTrades: records.reduce((total, record) => total + record.trades, 0),
    profitableDays: records.filter((record) => record.dailyPnl > 0).length,
    totalDays: records.length,
  }
}
