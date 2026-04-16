import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface StatCardProps {
  label: string
  value: string
  positive?: boolean
  hidden?: boolean
}

export function StatCard({ label, value, positive, hidden }: StatCardProps) {
  return (
    <Card>
      <CardContent className="pt-6">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p
          className={cn(
            'mt-1 text-base font-semibold tracking-tight sm:text-xl lg:text-2xl wrap-break-word',
            positive === true && !hidden && 'text-green-600 dark:text-green-400',
            positive === false && !hidden && 'text-red-500 dark:text-red-400'
          )}
        >
          {hidden ? '••••••' : value}
        </p>
      </CardContent>
    </Card>
  )
}
