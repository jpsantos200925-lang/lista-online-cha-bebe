export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-[#0f0f14] to-[#181824] p-4">
      <div className="text-center">
        {/* Animated spinner with gift icon */}
        <div className="mb-8">
          <span className="inline-block animate-bounce text-[#8b5cf6]">
            <svg
              width={64}
              height={64}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.7}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="8" width="18" height="4" rx="1" />
              <path d="M12 8v13M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
              <path d="M12 8S10 3 7.5 3.5 8 8 12 8Zm0 0s2-5 4.5-4.5S16 8 12 8Z" />
            </svg>
          </span>
        </div>

        <div className="relative w-20 h-20 mx-auto mb-8">
          <div className="absolute inset-0 rounded-full border-3 border-[#c4b5fd]/20" />
          <div className="absolute inset-0 rounded-full border-3 border-transparent border-t-[#8b5cf6] border-r-[#8b5cf6] animate-spin" />
        </div>

        {/* Text */}
        <p className="text-[#cbd5e1] text-lg font-medium">Preparando seu presente...</p>
      </div>
    </div>
  )
}
