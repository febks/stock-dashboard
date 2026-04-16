export interface Holding {
  id: string
  ticker: string
  name: string
  lots: number
  avgCost: number
  avgBuyPrice: number
  buyDate: string | null
  exchange: string | null
  currentPrice: number
  currentValue: number
  pnl: number
  pnlPercent: number
  allocation: number
}

export interface User {
  id: string
  email: string
  name?: string
}
