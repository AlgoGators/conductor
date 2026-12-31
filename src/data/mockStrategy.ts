import type { DailyPnlRecord, StrategyMetadata } from '../types/strategy'

const dailyResults = [
  -580, 320, -210, 640, -145, 390, 715, -280, 445, 180,
  -360, 520, 275, -195, 860, -410, 335, 590, -225, 470,
  125, -305, 680, 410, -170, 755, -260, 530, 295, 940,
]

const dailyTrades = [
  8, 6, 9, 11, 7, 10, 12, 8, 9, 6,
  11, 10, 7, 8, 13, 9, 10, 12, 7, 11,
  6, 8, 12, 10, 7, 13, 9, 11, 8, 14,
]

function dateOnly(date: Date): string {
  return date.toISOString().slice(0, 10)
}

function createDailyRecords(): DailyPnlRecord[] {
  const today = new Date()
  today.setUTCHours(0, 0, 0, 0)
  const firstDay = new Date(today)
  firstDay.setUTCDate(today.getUTCDate() - dailyResults.length + 1)

  let cumulativePnl = 0

  return dailyResults.map((dailyPnl, index) => {
    cumulativePnl += dailyPnl
    const date = new Date(firstDay)
    date.setUTCDate(firstDay.getUTCDate() + index)

    return {
      date: dateOnly(date),
      dailyPnl,
      cumulativePnl,
      trades: dailyTrades[index],
    }
  })
}

export const mockStrategy: StrategyMetadata = {
  name: 'momentum_alpha',
  id: 'STRAT-001',
  status: 'Running',
  assetClass: 'Equities',
  executionEngine: 'Praxis',
  startingCapital: 100_000,
  initialDate: dateOnly(new Date(Date.now() - 29 * 24 * 60 * 60 * 1000)),
}

export const mockDailyPerformance = createDailyRecords()
