import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import { Pencil, Trash2 } from 'lucide-react'
import type { Holding } from '../types'

interface HoldingRowProps {
  holding: Holding
  onEdit: (holding: Holding) => void
  onDelete: (id: string) => Promise<void>
}

function fmtIDR(n: number | null | undefined) {
  return (n ?? 0).toLocaleString('id-ID', { maximumFractionDigits: 0 })
}

function fmt(n: number | null | undefined, decimals = 2) {
  return (n ?? 0).toFixed(decimals)
}

export function HoldingRow({ holding, onEdit, onDelete }: HoldingRowProps) {
  const pnl = holding.pnl ?? 0
  const isPositive = pnl >= 0
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await onDelete(holding.id)
    } finally {
      setDeleting(false)
      setConfirmOpen(false)
    }
  }

  return (
    <>
      <div className="rounded-lg border border-border bg-card px-4 py-3 text-sm">

        {/* Row 1: ticker/name · P&L badge · actions */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="font-semibold">{holding.ticker}</p>
            <p className="truncate text-xs text-muted-foreground">{holding.name}</p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <Badge
              variant="outline"
              className={cn(
                isPositive
                  ? 'border-green-200 bg-green-50 text-green-700 dark:border-green-800 dark:bg-green-950 dark:text-green-400'
                  : 'border-red-200 bg-red-50 text-red-600 dark:border-red-800 dark:bg-red-950 dark:text-red-400'
              )}
            >
              {isPositive ? '+' : ''}{fmt(holding.pnlPercent)}%
            </Badge>
            <Button variant="ghost" size="icon-sm" onClick={() => onEdit(holding)}>
              <Pencil />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              className="text-destructive hover:text-destructive"
              onClick={() => setConfirmOpen(true)}
            >
              <Trash2 />
            </Button>
          </div>
        </div>

        {/* Row 2: metrics */}
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
          <span className="text-muted-foreground">
            {holding.lots} lot · avg IDR {fmtIDR(holding.avgCost)}
          </span>
          <span className="text-muted-foreground">
            IDR {fmtIDR(holding.currentPrice)} current
          </span>
          <span className="font-medium">
            IDR {fmtIDR(holding.currentValue)}
            <span className="ml-1 text-muted-foreground font-normal">
              ({fmt(holding.allocation, 1)}%)
            </span>
          </span>
          <span className={cn(isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400')}>
            {isPositive ? '+' : ''}IDR {fmtIDR(pnl)}
          </span>
        </div>

      </div>

      {/* Delete confirmation */}
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete {holding.ticker}?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            This will permanently remove {holding.name} from your portfolio.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete} disabled={deleting}>
              {deleting ? 'Deleting...' : 'Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
