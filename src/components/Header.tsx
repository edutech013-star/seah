'use client'

const HangulCharacter = () => (
  <svg width="160" height="160" viewBox="0 0 160 160" className="animate-float drop-shadow-lg">
    {/* Background circle */}
    <circle cx="80" cy="80" r="72" fill="#EBF4FF" stroke="#b3d4f5" strokeWidth="2" />
    <circle cx="80" cy="80" r="64" fill="white" />

    {/* Big 가 character */}
    <text
      x="80"
      y="100"
      textAnchor="middle"
      fontSize="72"
      fontWeight="900"
      fill="#4B9FE1"
      fontFamily="'Malgun Gothic', sans-serif"
    >
      가
    </text>

    {/* Small decorative letters orbiting */}
    <text x="18" y="50" fontSize="18" fontWeight="700" fill="#EF6DA3" fontFamily="'Malgun Gothic', sans-serif">나</text>
    <text x="128" y="50" fontSize="18" fontWeight="700" fill="#5CC87A" fontFamily="'Malgun Gothic', sans-serif">다</text>
    <text x="18" y="120" fontSize="18" fontWeight="700" fill="#FFD166" fontFamily="'Malgun Gothic', sans-serif">라</text>
    <text x="128" y="120" fontSize="18" fontWeight="700" fill="#9B7FE8" fontFamily="'Malgun Gothic', sans-serif">마</text>

    {/* Stars */}
    <circle cx="80" cy="12" r="5" fill="#FFD166" />
    <circle cx="148" cy="80" r="4" fill="#EF6DA3" />
    <circle cx="12" cy="80" r="4" fill="#5CC87A" />
    <circle cx="80" cy="148" r="5" fill="#9B7FE8" />
  </svg>
)

export default function Header() {
  return (
    <header className="relative text-center py-10 overflow-hidden">
      {/* Character illustration */}
      <div className="flex justify-center mb-4">
        <HangulCharacter />
      </div>

      {/* Title */}
      <h1 className="text-5xl font-black tracking-tight mb-2 shimmer-text">
        세아의 오답노트
      </h1>

      <p className="text-blue-500 text-lg font-medium opacity-80 mt-1">
        ✦ 틀린 문제도 내 편 ✦ AI가 함께하는 스마트 학습
      </p>

      {/* Decorative dots */}
      <div className="flex items-center justify-center gap-3 mt-5">
        <div className="h-1 w-24 bg-gradient-to-r from-transparent to-blue-400 rounded-full" />
        <div className="flex gap-1.5">
          {['#4B9FE1', '#EF6DA3', '#5CC87A', '#FFD166', '#9B7FE8'].map((c, i) => (
            <div key={i} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
          ))}
        </div>
        <div className="h-1 w-24 bg-gradient-to-l from-transparent to-blue-400 rounded-full" />
      </div>
    </header>
  )
}
