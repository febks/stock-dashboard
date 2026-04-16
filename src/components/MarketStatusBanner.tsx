import { useEffect, useState } from 'react'
import { getIDXMarketStatus, type MarketStatus } from '@/lib/marketHours'
import { cn } from '@/lib/utils'
import { Clock, TrendingUp, AlertTriangle } from 'lucide-react'

export function MarketStatusBanner() {
  const [status, setStatus] = useState<MarketStatus>(getIDXMarketStatus)

  // Re-check every minute
  useEffect(() => {
    const id = setInterval(() => setStatus(getIDXMarketStatus()), 60_000)
    return () => clearInterval(id)
  }, [])

  if (status.state === 'open') return null

  const isBreak = status.state === 'break'

  return (
    <div
      className={cn(
        'flex items-center justify-center gap-3 rounded-lg border px-4 py-3 text-sm text-center',
        isBreak
          ? 'border-yellow-200 bg-yellow-50 text-yellow-800 dark:border-yellow-800 dark:bg-yellow-950 dark:text-yellow-300'
          : 'border-orange-200 bg-orange-50 text-orange-800 dark:border-orange-800 dark:bg-orange-950 dark:text-orange-300'
      )}
    >
      {isBreak ? (
        <Clock className="mt-0.5 size-4 shrink-0" />
      ) : status.label === 'Belum Buka' ? (
        <TrendingUp className="mt-0.5 size-4 shrink-0" />
      ) : (
        <AlertTriangle className="mt-0.5 size-4 shrink-0" />
      )}
      <div>
        <p className="font-medium">{status.label}</p>
        <p className="text-xs opacity-80">{status.detail}</p>
      </div>
    </div>
  )
}
