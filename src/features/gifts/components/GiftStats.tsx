import type { Gift } from '@/types'

interface GiftStatsProps {
  gifts: Gift[]
}

export function GiftStats({ gifts }: GiftStatsProps) {
  const total = gifts.length

  return (
    <div className="text-center mb-8">
      <p className="text-[#cbd5e1] text-sm uppercase tracking-wider mb-2">Presentes</p>
      <p className="text-6xl font-bold text-[#8b5cf6]">{total}</p>
    </div>
  )
}
