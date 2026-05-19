'use client'

import { useEffect, useState } from 'react'

const MESSAGES = [
  '문제를 분석하는 중... 📖',
  'AI가 열심히 생각하는 중... ✨',
  '유사 문제를 만드는 중... ⭐',
  '핵심 개념을 정리하는 중... 💡',
  '빈칸 문제를 생성하는 중... 🎯',
  '거의 다 됐어요! 조금만 기다려줘... 🌟',
]

const HANGUL = ['가', '나', '다', '라', '마', '바']
const COLORS = ['#4B9FE1', '#EF6DA3', '#5CC87A', '#FFD166', '#9B7FE8', '#FF9F43']

interface Props {
  phase: 'analyzing' | 'generating'
}

export default function LoadingSpinner({ phase }: Props) {
  const [msgIndex, setMsgIndex] = useState(0)
  const [frame, setFrame] = useState(0)

  useEffect(() => {
    const t1 = setInterval(() => setMsgIndex((i) => (i + 1) % MESSAGES.length), 1800)
    const t2 = setInterval(() => setFrame((f) => (f + 1) % HANGUL.length), 400)
    return () => { clearInterval(t1); clearInterval(t2) }
  }, [])

  return (
    <div className="seah-card p-10 text-center animate-slide-up mb-6">
      {/* Spinning hangul letters */}
      <div className="relative inline-flex items-center justify-center w-32 h-32 mb-6">
        {/* Orbit ring */}
        <div className="absolute inset-0 rounded-full border-4 border-dashed border-blue-100 animate-spin-slow" />

        {/* Orbiting letters */}
        {HANGUL.map((letter, i) => {
          const angle = (i / HANGUL.length) * 2 * Math.PI - Math.PI / 2
          const x = 50 + 44 * Math.cos(angle)
          const y = 50 + 44 * Math.sin(angle)
          return (
            <span
              key={i}
              className="absolute text-lg font-black"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                transform: 'translate(-50%, -50%)',
                color: COLORS[i],
                opacity: i === frame ? 1 : 0.3,
                transition: 'opacity 0.3s',
                fontFamily: "'Malgun Gothic', sans-serif",
              }}
            >
              {letter}
            </span>
          )
        })}

        {/* Center circle */}
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-lg animate-float">
          <span className="text-2xl font-black text-white" style={{ fontFamily: "'Malgun Gothic', sans-serif" }}>
            {phase === 'analyzing' ? '분' : '생'}
          </span>
        </div>
      </div>

      <h3 className="text-xl font-bold text-blue-600 mb-2">
        {phase === 'analyzing' ? '📸 문제 분석 중' : '✨ 문제 생성 중'}
      </h3>
      <p className="text-blue-400 text-sm transition-all duration-500">
        {MESSAGES[msgIndex]}
      </p>

      {/* Progress bar */}
      <div className="mt-5 h-2 bg-blue-100 rounded-full overflow-hidden max-w-xs mx-auto">
        <div
          className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full"
          style={{ width: '60%', animation: 'shimmer 1.5s linear infinite', backgroundSize: '200% auto' }}
        />
      </div>
    </div>
  )
}
