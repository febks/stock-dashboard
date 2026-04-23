import type { Holding } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";
import { HoldingRow } from "./HoldingRow";

type HoldingRowContainerProps = {
  holdings: Holding[]
  isLoading?: boolean
  onEdit: (holding: Holding) => void
  onDelete: (id: string) => Promise<void>
}

function HoldingRowSkeleton() {
  return (
    <div className="rounded-lg border border-border bg-card px-4 py-3">
      {/* Row 1: ticker/name · badge · actions */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 space-y-1.5">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-3 w-32" />
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <Skeleton className="h-5 w-12 rounded-full" />
          <Skeleton className="h-7 w-7 rounded-md" />
          <Skeleton className="h-7 w-7 rounded-md" />
        </div>
      </div>
      {/* Row 2: metrics */}
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
        <Skeleton className="h-3 w-36" />
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-3 w-20" />
      </div>
    </div>
  )
}

export function HoldingRowContainer({
  holdings,
  isLoading = true,
  onEdit,
  onDelete
}: HoldingRowContainerProps) {

  if (isLoading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <HoldingRowSkeleton key={i} />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {holdings.map((h) => (
        <HoldingRow
          key={h.id}
          holding={h}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}