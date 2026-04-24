interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  showIcon?: boolean
}

export function Logo({ size = 'md', showIcon = true }: LogoProps) {
  const textSize = { sm: 'text-base', md: 'text-lg', lg: 'text-2xl' }[size]
  const iconSize = { sm: 'w-6 h-6', md: 'w-7 h-7', lg: 'w-9 h-9' }[size]
  const svgSize = { sm: 12, md: 14, lg: 18 }[size]

  return (
    <div className="flex items-center gap-2">
      {showIcon && (
        <div
          className={`${iconSize} rounded-lg flex items-center justify-center shrink-0`}
          style={{
            background: 'rgba(173, 255, 47, 0.08)',
            border: '1px solid rgba(173, 255, 47, 0.2)',
          }}
        >
          <svg
            width={svgSize}
            height={svgSize}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 3L2 8L5 13M11 3L14 8L11 13M7 2L9 14"
              stroke="#adff2f"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
      <span className={`${textSize} font-bold tracking-tight`}>
        <span className="text-white">Chagas</span>
        <span style={{ color: '#adff2f' }}>.dev</span>
      </span>
    </div>
  )
}
