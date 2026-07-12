import type { ReactNode } from 'react'
import { CATEGORIES } from '@/schemas/gift.schema'

interface CategoryFilterProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
}

const categoryLabels: Record<string, string> = {
  todos: 'Todos',
  higiene: 'Higiene',
  quarto: 'Quarto',
  roupinhas: 'Roupinhas',
  passeio: 'Passeio',
}

const iconProps = {
  width: 26,
  height: 26,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

const categoryIcons: Record<string, ReactNode> = {
  // gift
  todos: (
    <svg {...iconProps}>
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8v13M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
      <path d="M12 8S10 3 7.5 3.5 8 8 12 8Zm0 0s2-5 4.5-4.5S16 8 12 8Z" />
    </svg>
  ),
  // bottle
  higiene: (
    <svg {...iconProps}>
      <path d="M10 2h4M9.5 5h5M9 8h6v11a3 3 0 0 1-3 3 3 3 0 0 1-3-3V8Z" />
      <path d="M9 12h6" />
    </svg>
  ),
  // crib
  quarto: (
    <svg {...iconProps}>
      <path d="M3 8v11M21 8v11M3 12h18M3 19h18" />
      <path d="M3 8h18M7 12v7M11 12v7M15 12v7M19 12v7" />
    </svg>
  ),
  // shirt
  roupinhas: (
    <svg {...iconProps}>
      <path d="M8 3 4 6l2 3 2-1v10h8V8l2 1 2-3-4-3-1 2a3 3 0 0 1-6 0L8 3Z" />
    </svg>
  ),
  // stroller
  passeio: (
    <svg {...iconProps}>
      <path d="M4 5a8 8 0 0 1 8 8H4V5Z" />
      <path d="M12 13V4a8 8 0 0 1 8 8M4 13v3M20 13v3" />
      <circle cx="7" cy="19" r="2" />
      <circle cx="17" cy="19" r="2" />
    </svg>
  ),
}

export function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="mb-8">
      <h2 className="text-[#f8fafc] text-lg font-semibold mb-4">Categorias</h2>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {CATEGORIES.map(category => {
          const isActive = selectedCategory === category
          return (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className="flex flex-col items-center gap-2 shrink-0 w-18 transition-all cursor-pointer"
            >
              <span
                className={`
                  w-16 h-16 rounded-2xl flex items-center justify-center transition-all
                  ${
                    isActive
                      ? 'bg-[#8b5cf6] text-white shadow-lg shadow-[#8b5cf6]/30'
                      : 'bg-[#181824] border border-[#2a2a3a] text-[#9ca3af] hover:border-[#8b5cf6]/50'
                  }
                `}
              >
                {categoryIcons[category] || categoryIcons.todos}
              </span>
              <span
                className={`text-xs whitespace-nowrap ${
                  isActive ? 'text-[#f8fafc] font-medium' : 'text-[#cbd5e1]'
                }`}
              >
                {categoryLabels[category] || category}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
