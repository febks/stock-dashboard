import { useQuery } from '@tanstack/react-query'
import { api } from '../api/client'
import type { Holding } from '../types'

async function fetchHoldings(): Promise<Holding[]> {
  const res = await api.get<Holding[]>('/holdings')
  return res.data
}

export function useHoldings() {
  return useQuery({
    queryKey: ['holdings'],
    queryFn: fetchHoldings,
  })
}
