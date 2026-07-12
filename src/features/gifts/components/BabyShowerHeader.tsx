import type { Gift } from '@/types'

interface BabyShowerHeaderProps {
  babyName: string
  babyPhoto?: string
  description?: string
  gifts: Gift[]
}

export function BabyShowerHeader({
  babyName,
  babyPhoto,
  description,
  gifts,
}: BabyShowerHeaderProps) {
  const total = gifts.length

  return (
    <div className="mb-8">
      <div className="text-center">
        {/* Baby Photo with floating hearts */}
        {babyPhoto && (
          <div className="mb-6 flex justify-center">
            <div className="relative">
              <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-[#8b5cf6] shadow-2xl shadow-[#8b5cf6]/30">
                <img src={babyPhoto} alt={babyName} className="w-full h-full object-cover" />
              </div>
              {/* Decorative hearts */}
              <span className="absolute -top-1 -left-2 text-[#8b5cf6] text-xl">💜</span>
              <span className="absolute top-6 -right-4 text-[#a78bfa] text-lg">💜</span>
              <span className="absolute bottom-4 -left-5 text-[#a78bfa] text-base">💜</span>
              <span className="absolute -bottom-1 right-2 text-[#8b5cf6] text-lg">💜</span>
              <span className="absolute top-1/2 -right-6 text-[#c4b5fd] text-sm">💜</span>
            </div>
          </div>
        )}

        {/* Title */}
        <h1
          className="text-4xl mb-4 text-[#f8fafc]"
          style={{ fontFamily: '"Segoe Script", "Brush Script MT", cursive' }}
        >
          Chá de Bebê da <span className="text-[#a78bfa]">{babyName}</span>
          <span className="text-[#8b5cf6]">💜</span>
        </h1>

        {/* Description */}
        {description && (
          <p className="text-[#cbd5e1] text-sm mb-8 max-w-md mx-auto leading-relaxed whitespace-pre-wrap">
            {description}
          </p>
        )}

        {/* Stats card */}
        <div className="bg-[#181824] border border-[#2a2a3a] rounded-2xl px-4 py-5 mb-10 max-w-md mx-auto">
          <p className="text-3xl font-bold text-[#f8fafc]">{total}</p>
          <p className="text-[#cbd5e1] text-sm mt-1">Presentes</p>
        </div>
      </div>
    </div>
  )
}
