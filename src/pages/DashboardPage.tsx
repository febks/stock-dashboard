import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useHoldings } from '../hooks/useHoldings'
import { AllocationChart } from '../components/AllocationChart'
import { HoldingForm } from '@/components/HoldingForm'
import { StatCard } from '@/components/StatCard'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Plus, FileDown, Eye, EyeOff, Moon, Sun, LogOut } from 'lucide-react'
import { api } from '../api/client'
import type { Holding } from '../types'
import { MarketStatusBanner } from '@/components/MarketStatusBanner'
import { useTheme } from '../hooks/useTheme'
import { useAuthStore } from '../store/authStore'
import { HoldingRowContainer } from '@/components/HoldingRowContainer'

export function DashboardPage() {
  const queryClient = useQueryClient()
  const { data: holdings = [], isLoading } = useHoldings()
  const [formOpen, setFormOpen] = useState(false)
  const [editingHolding, setEditingHolding] = useState<Holding | null>(null)
  const [valuesHidden, setValuesHidden] = useState(true)
  const { theme, toggleTheme } = useTheme()

  const totalValue = holdings.reduce((sum, h) => sum + (h.currentValue ?? 0), 0)
  const totalPnl = holdings.reduce((sum, h) => sum + (h.pnl ?? 0), 0)

  const handleEdit = (holding: Holding) => {
    setEditingHolding(holding)
    setFormOpen(true)
  }

  const handleDelete = async (id: string) => {
    await api.delete(`/holdings/${id}`)
    await queryClient.invalidateQueries({ queryKey: ['holdings'] })
  }

  const handleFormClose = (open: boolean) => {
    setFormOpen(open)
    if (!open) setEditingHolding(null)
  }

  const downloadReport = () => {
    api.get('/reports/pdf', { responseType: 'blob' }).then((res) => {
      const url = URL.createObjectURL(res.data)
      const a = document.createElement('a')
      a.href = url
      a.download = 'portfolio-report.pdf'
      a.click()
    })
  }

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6">
      <div className="mx-auto max-w-5xl space-y-4 sm:space-y-6">

        {/* Header */}
        <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:items-center sm:justify-between sm:pt-8">
          <p className="text-2xl font-bold sm:text-3xl">Portfolio</p>
          <div className="flex items-center justify-between sm:justify-end sm:gap-2">
            <div className="flex gap-2">
              <Button variant="outline" size="icon" onClick={toggleTheme}>
                {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </Button>
              <Button variant="outline" size="icon" onClick={() => useAuthStore.getState().logout()}>
                <LogOut className="size-4" />
              </Button>
            </div>
            <div className="flex gap-2 sm:ml-2">
              <Button onClick={() => setFormOpen(true)}>
                <Plus className="size-4" />
                <span className="hidden sm:inline">Add Holding</span>
              </Button>
              <Button variant="outline" onClick={downloadReport}>
                <FileDown className="size-4" />
                <span className="hidden sm:inline">Download PDF</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Market status */}
        <MarketStatusBanner />

        {/* Stats */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs text-muted-foreground">Overview</p>
            {!isLoading && (
              <button
                onClick={() => setValuesHidden((v) => !v)}
                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                {valuesHidden ? <Eye className="size-3.5" /> : <EyeOff className="size-3.5" />}
                {valuesHidden ? 'Show' : 'Hide'}
              </button>
            )}
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            {isLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <Card key={i}>
                  <CardContent className="pt-6">
                    <Skeleton className="h-3.5 w-16 mb-2" />
                    <Skeleton className="h-6 w-24" />
                  </CardContent>
                </Card>
              ))
            ) : (
              <>
                <StatCard label="Total Value" value={`IDR ${totalValue.toLocaleString('id-ID', { maximumFractionDigits: 0 })}`} hidden={valuesHidden} />
                <StatCard label="Total P&L" value={`IDR ${totalPnl.toLocaleString('id-ID', { maximumFractionDigits: 0 })}`} positive={totalPnl >= 0} hidden={valuesHidden} />
                <StatCard label="Holdings" value={String(holdings.length)} />
              </>
            )}
          </div>
        </div>

        {/* Chart */}
        <AllocationChart 
          holdings={holdings}
          isLoading={isLoading}
        />

        {/* Table */}
        <HoldingRowContainer
          holdings={holdings}
          onEdit={handleEdit}
          onDelete={handleDelete}
          isLoading={isLoading}
        />
      </div>

      <HoldingForm
        open={formOpen}
        onOpenChange={handleFormClose}
        holding={editingHolding}
      />
    </div>
  )
}
