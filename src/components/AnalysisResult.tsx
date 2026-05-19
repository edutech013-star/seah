'use client'

import { Analysis } from '@/utils/prompts'

const DIFF_STYLE = {
  하: { color: '#5CC87A', bg: 'rgba(92,200,122,0.12)', border: 'rgba(92,200,122,0.4)' },
  중: { color: '#FF9F43', bg: 'rgba(255,159,67,0.12)', border: 'rgba(255,159,67,0.4)' },
  상: { color: '#EF6DA3', bg: 'rgba(239,109,163,0.12)', border: 'rgba(239,109,163,0.4)' },
}

interface Props { analysis: Analysis }

export default function AnalysisResult({ analysis }: Props) {
  const diff = analysis.difficulty as '하' | '중' | '상'
  const ds = DIFF_STYLE[diff] ?? DIFF_STYLE['중']

  return (
    <section className="seah-card p-6 mb-6 animate-slide-up">
      <h2 className="section-title">
        <span>🔍</span> 문제 분석 결과
      </h2>

      <div className="grid grid-cols-2 gap-3 mb-4 sm:grid-cols-3">
        {[
          { label: '과목', value: analysis.subject, emoji: '📚' },
          { label: '학년', value: analysis.grade, emoji: '🎓' },
          { label: '단원', value: analysis.unit, emoji: '📖' },
          { label: '주제', value: analysis.topic, emoji: '🎯' },
          { label: '문제 유형', value: analysis.problemType, emoji: '📝' },
          { label: '이미지', value: analysis.imageDimension, emoji: '🖼️' },
        ].map(({ label, value, emoji }) => (
          <div key={label} className="bg-blue-50 border border-blue-100 rounded-xl p-3">
            <p className="text-blue-400 text-xs mb-1">{emoji} {label}</p>
            <p className="text-gray-700 font-semibold text-sm">{value}</p>
          </div>
        ))}
      </div>

      {/* Difficulty */}
      <div
        className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4"
        style={{ background: ds.bg, border: `1.5px solid ${ds.border}` }}
      >
        <span className="w-2 h-2 rounded-full" style={{ background: ds.color }} />
        <span className="text-sm font-bold" style={{ color: ds.color }}>난이도: {diff}</span>
      </div>

      {/* Key concepts */}
      <div className="mb-4">
        <p className="text-blue-400 text-xs mb-2">✦ 핵심 개념</p>
        <div className="flex flex-wrap gap-2">
          {analysis.keyConcepts.map((c, i) => (
            <span key={i} className="concept-tag">{c}</span>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
        <p className="text-blue-400 text-xs mb-1">📋 문제 요약</p>
        <p className="text-gray-700 text-sm leading-relaxed">{analysis.problemSummary}</p>
      </div>
    </section>
  )
}
