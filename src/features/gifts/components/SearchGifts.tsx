interface SearchGiftsProps {
  searchTerm: string
  onSearchChange: (term: string) => void
  placeholder?: string
}

export function SearchGifts({
  searchTerm,
  onSearchChange,
  placeholder = 'Buscar presente...',
}: SearchGiftsProps) {
  return (
    <div className="mb-8">
      <div className="relative flex-1">
        <input
          type="text"
          value={searchTerm}
          onChange={e => onSearchChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-3 pr-12 bg-[#181824] border border-[#2a2a3a] text-[#f8fafc] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8b5cf6] placeholder-[#666]"
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9ca3af]">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </span>
      </div>
    </div>
  )
}
