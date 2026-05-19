'use client'

import { useState } from 'react'
import { ConceptData } from '@/utils/prompts'

interface Props { data: ConceptData }

type Status = 'idle' | 'correct' | 'wrong'

export default function FillInTheBlank({ data }: Props) {
  const { fillInTheBlank } = data
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [statuses, setStatuses] = useState<Record<number, Status>>({})
  const [showAll, setShowAll] = useState(false)
  const [score, setScore] = useState<number | null>(null)

  const handleChange = (num: number, val: string) => {
    setAnswers((prev) => ({ ...prev, [num]: val }))
    if (statuses[num]) setStatuses((prev) => ({ ...prev, [num]: 'idle' }))
  }

  const checkOne = (num: number, answer: string) => {
    const userAns = (answers[num] ?? '').trim()
    const isCorrect = userAns === answer.trim() || userAns.includes(answer.trim()) || answer.trim().includes(userAns)
    setStatuses((prev) => ({ ...prev, [num]: isCorrect ? 'correct' : 'wrong' }))
  }

  const checkAll = () => {
    const newStatuses: Record<number, Status> = {}
    let correct = 0
    fillInTheBlank.forEach(({ number, answer }) => {
      const userAns = (answers[number] ?? '').trim()
      const isCorrect = userAns === answer.trim() || userAns.includes(answer.trim()) || answer.trim().includes(userAns)
      newStatuses[number] = isCorrect ? 'correct' : 'wrong'
      if (isCorrect) correct++
    })
    setStatuses(newStatuses)
    setScore(correct)
  }

  const reset = () => {
    setAnswers({})
    setStatuses({})
    setScore(null)
    setShowAll(false)
  }

  const renderSentence = (sentence: string, num: number, answer: string) => {
    const parts = sentence.split('_____')
    return (
      <span className="text-gray-700 text-sm leading-relaxed">
        {parts[0]}
        <input
          type="text"
          value={answers[num] ?? ''}
          onChange={(e) => handleChange(num, e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && checkOne(num, answer)}
          className={`fill-blank-input ${statuses[num] === 'correct' ? 'correct' : statuses[num] === 'wrong' ? 'wrong' : ''}`}
          placeholder="정답 입력"
        />
        {parts[1] ?? ''}
      </span>
    )
  }

  return (
    <section className="seah-card p-6 mb-6 animate-slide-up">
      <div className="flex items-center justify-between mb-5">
        <h2 className="section-title mb-0">
          <span>✏️</span> 빈칸 채우기 문제
          <span className="text-sm font-normal text-gray-400">(10문제)</span>
        </h2>
        {score !== null && (
          <div className="text-right">
            <span
              className="text-2xl font-black"
              style={{ color: score >= 8 ? '#5CC87A' : score >= 5 ? '#FF9F43' : '#EF6DA3' }}
            >
              {score}/10
            </span>
            <p className="text-xs text-gray-400">
              {score >= 8 ? '대단해요! 🌟' : score >= 5 ? '잘 했어요! ⭐' : '다시 도전! 💪'}
            </p>
          </div>
        )}
      </div>

      <div className="space-y-4">
        {fillInTheBlank.map(({ number, sentence, answer, hint }) => (
          <div
            key={number}
            className={`bg-white border-2 rounded-xl p-4 transition-all ${
              statuses[number] === 'correct'
                ? 'border-green-300 bg-green-50'
                : statuses[number] === 'wrong'
                ? 'border-red-300 bg-red-50'
                : 'border-blue-100'
            }`}
          >
            <div className="flex items-start gap-3">
              <span className="answer-badge shrink-0">{number}</span>
              <div className="flex-1">
                <div className="mb-2">
                  {renderSentence(sentence, number, answer)}
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => checkOne(number, answer)}
                    className="text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-1 rounded-full border border-blue-200 transition-all font-semibold"
                  >
                    확인
                  </button>
                  <span className="text-gray-400 text-xs">💡 {hint}</span>
                  {statuses[number] === 'correct' && (
                    <span className="text-green-500 text-xs font-bold">✓ 정답!</span>
                  )}
                  {statuses[number] === 'wrong' && (
                    <span className="text-red-400 text-xs font-bold">✗ 틀렸어요</span>
                  )}
                  {(showAll || statuses[number] === 'wrong') && (
                    <span className="text-orange-500 text-xs">정답: <strong>{answer}</strong></span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 mt-6 flex-wrap">
        <button className="seah-btn px-6 py-2.5 text-sm" onClick={checkAll}>
          🎯 전체 채점
        </button>
        <button
          className="px-6 py-2.5 text-sm bg-yellow-50 hover:bg-yellow-100 text-yellow-700 rounded-full border-2 border-yellow-200 transition-all font-bold"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? '정답 숨기기' : '📋 정답 보기'}
        </button>
        <button
          className="px-6 py-2.5 text-sm bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-full border-2 border-gray-200 transition-all font-bold"
          onClick={reset}
        >
          🔄 다시 풀기
        </button>
      </div>
    </section>
  )
}
