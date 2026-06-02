'use client'

export default function Header() {
  return (
    <header className="relative text-center py-10 overflow-hidden">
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
