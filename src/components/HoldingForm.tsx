import { useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { api } from '../api/client'
import { useQueryClient } from '@tanstack/react-query'
import type { Holding } from '../types'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  holding?: Holding | null
}

const empty = { ticker: '', name: '', lots: '', avgBuyPrice: '', buyDate: '', exchange: 'IDX' }

export function HoldingForm({ open, onOpenChange, holding }: Props) {
  const queryClient = useQueryClient()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState(empty)
  const isEdit = !!holding

  // Pre-fill when editing
  useEffect(() => {
    if (holding) {
      setForm({
        ticker: holding.ticker,
        name: holding.name,
        lots: String(holding.lots),
        avgBuyPrice: String(holding.avgBuyPrice),
        buyDate: holding.buyDate ?? '',
        exchange: holding.exchange ?? '',
      })
    } else {
      setForm(empty)
    }
  }, [holding, open])

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = async () => {
    if (!form.ticker || !form.name || !form.lots || !form.avgBuyPrice) return
    setLoading(true)
    try {
      const payload = {
        ticker: form.ticker.toUpperCase(),
        name: form.name,
        lots: parseFloat(form.lots),
        avgBuyPrice: parseFloat(form.avgBuyPrice),
        buyDate: form.buyDate || undefined,
        exchange: form.exchange || 'IDX',
      }
      if (isEdit) {
        await api.patch(`/holdings/${holding!.id}`, payload)
      } else {
        await api.post('/holdings', payload)
      }
      await queryClient.invalidateQueries({ queryKey: ['holdings'] })
      onOpenChange(false)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Edit Holding' : 'Add Holding'}</DialogTitle>
        </DialogHeader>

        <div className="space-y-3 py-2">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Ticker *</Label>
              <Input
                placeholder="BBCA"
                value={form.ticker}
                onChange={set('ticker')}
                disabled={isEdit}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Exchange</Label>
              <Input placeholder="IDX" value={form.exchange} onChange={set('exchange')} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Company Name *</Label>
            <Input placeholder="Bank Central Asia Tbk" value={form.name} onChange={set('name')} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Lot *</Label>
              <Input type="number" placeholder="10" value={form.lots} onChange={set('lots')} />
            </div>
            <div className="space-y-1.5">
              <Label>Avg Buy Price (IDR) *</Label>
              <Input type="number" placeholder="9500" value={form.avgBuyPrice} onChange={set('avgBuyPrice')} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Buy Date</Label>
            <Input type="date" value={form.buyDate} onChange={set('buyDate')} />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? (isEdit ? 'Saving...' : 'Adding...') : (isEdit ? 'Save' : 'Add Holding')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
