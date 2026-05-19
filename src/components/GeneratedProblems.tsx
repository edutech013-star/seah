'use client'

import { useState } from 'react'
import { Problem } from '@/utils/prompts'

interface Props { problems: Problem[] }

const TYPE_BADGE: Record<string, string> = {
  객관식: 'bg-blue-100 text-blue-700 border-blue-200',
  주관식: 'bg-purple-100 text-purple-700 border-purple-200',
  서술형: 'bg-orange-100 text-orange-700 border-orange-200',
  계산형: 'bg-green-100 text-green-700 border-green-200',
}

function ProblemCard({ problem, index }: { problem: Problem; index: number }) {
  const [showAnswer, setShowAnswer] = useState(false)
  const [selected, setSelected] = useState<number | null>(null)

  const badgeClass = TYPE_BADGE[problem.type] ?? 'bg-blue-100 text-blue-700 border-blue-200'

  const getOptionClass = (i: number) => {
    if (!showAnswer) {
      return selected === i
        ? 'bg-blue-100 border-blue-400 text-blue-700'
        : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-blue-50 hover:border-blue-200'
    }
    const answerIdx = problem.options?.findIndex((o) => o.startsWith(problem.answer.charAt(0))) ?? -1
    if (i === answerIdx) return 'bg-green-100 border-green-400 text-green-700'
    if (i === selected) return 'bg-red-100 border-red-400 text-red-600'
    return 'bg-gray-50 border-gray-100 text-gray-400 opacity-60'
  }

  return (
    <div
      className="problem-card animate-slide-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <span className="answer-badge">문제 {problem.number}</span>
        <span className={`text-xs px-2.5 py-0.5 rounded-full border font-semibold ${badgeClass}`}>
          {problem.type}
        </span>
        {problem.needsImage && (
          <span className="text-xs px-2.5 py-0.5 rounded-full border border-sky-200 bg-sky-50 text-sky-600 font-semibold">
            🖼️ {problem.imageDimension}
          </span>
        )}
      </div>

      {/* Question */}
      <p className="text-gray-700 text-sm leading-relaxed mb-4 font-medium">{problem.question}</p>

      {/* Generated image */}
      {problem.imageUrl && (
        <div className="mb-4 rounded-xl overflow-hidden border border-blue-100">
          <img src={problem.imageUrl} alt="문제 이미지" className="w-full max-h-64 object-contain bg-gray-50" />
        </div>
      )}

      {/* Image description */}
      {problem.needsImage && !problem.imageUrl && problem.imageDescription && (
        <div className="mb-4 bg-sky-50 border border-sky-200 rounded-xl p-3">
          <p className="text-xs text-sky-500 mb-1">🖼️ 이미지 설명</p>
          <p className="text-sky-700 text-sm">{problem.imageDescription}</p>
        </div>
      )}

      {/* Options */}
      {problem.options && problem.options.length > 0 && (
        <div className="space-y-2 mb-4">
          {problem.options.map((opt, i) => (
            <button
              key={i}
              className={`w-full text-left text-sm px-4 py-2.5 rounded-xl border-2 transition-all ${getOptionClass(i)}`}
              onClick={() => { if (!showAnswer) setSelected(i) }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}

      {/* Answer section */}
      {showAnswer ? (
        <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4">
          <p className="text-xs text-green-500 mb-1">✓ 정답</p>
          <p className="text-green-700 font-bold text-sm mb-2">{problem.answer}</p>
          <p className="text-xs text-green-500 mb-1">📖 해설</p>
          <p className="text-green-700 text-sm leading-relaxed">{problem.explanation}</p>
        </div>
      ) : (
        <button
          className="text-sm bg-blue-50 hover:bg-blue-100 text-blue-600 px-4 py-2 rounded-full border-2 border-blue-200 transition-all font-semibold"
          onClick={() => setShowAnswer(true)}
        >
          정답 보기
        </button>
      )}
    </div>
  )
}

export default function GeneratedProblems({ problems }: Props) {
  const [showAll, setShowAll] = useState(false)

  return (
    <section className="seah-card p-6 mb-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="section-title mb-0">
          <span>📝</span> 생성된 유사 문제
          <span className="text-sm font-normal text-gray-400">({problems.length}문제)</span>
        </h2>
        <button
          className="text-sm text-blue-400 hover:text-blue-600 transition-all underline underline-offset-2"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? '접기' : '전체 보기'}
        </button>
      </div>

      <div className="space-y-2">
        {(showAll ? problems : problems.slice(0, 3)).map((p, i) => (
          <ProblemCard key={p.number} problem={p} index={i} />
        ))}
      </div>

      {!showAll && problems.length > 3 && (
        <button
          className="seah-btn w-full py-3 mt-4 text-sm"
          onClick={() => setShowAll(true)}
        >
          나머지 {problems.length - 3}문제 더 보기 ▼
        </button>
      )}
    </section>
  )
}
