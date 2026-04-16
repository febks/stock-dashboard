import { useState } from 'react'
import { PieChart, Pie, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Holding } from '../types'

interface AllocationChartProps {
  holdings: Holding[]
}

const COLORS = [
  '#6366f1', '#8b5cf6', '#a78bfa', '#c4b5fd',
  '#818cf8', '#4f46e5', '#7c3aed', '#5b21b6',
]

export function AllocationChart({ holdings }: AllocationChartProps) {
  const [open, setOpen] = useState(true)

  if (holdings.length === 0) return null

  const data = holdings.map((h, i) => ({
    name: h.ticker,
    value: parseFloat((h.allocation ?? 0).toFixed(2)),
    fill: COLORS[i % COLORS.length],
  }))

  return (
    <Card>
      <CardHeader
        className="cursor-pointer select-none"
        onClick={() => setOpen((o) => !o)}
      >
        <div className="flex items-center justify-between">
          <CardTitle>Allocation</CardTitle>
          <ChevronDown
            className={cn(
              'size-4 text-muted-foreground transition-transform duration-200',
              open && 'rotate-180'
            )}
          />
        </div>
      </CardHeader>

      <div
        className={cn(
          'grid transition-all duration-200 ease-in-out',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        )}
      >
        <div className="overflow-hidden">
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={2}
                  dataKey="value"
                />
                <Tooltip
                  formatter={(value) => [`${value ?? 0}%`, 'Allocation']}
                  contentStyle={{ borderRadius: '8px', fontSize: '13px' }}
                />
                <Legend
                  formatter={(value) => (
                    <span className="text-sm text-foreground">{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </div>
      </div>
    </Card>
  )
}
