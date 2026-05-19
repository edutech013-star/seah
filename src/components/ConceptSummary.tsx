'use client'

import { useState } from 'react'
import { ConceptData } from '@/utils/prompts'

interface Props { data: ConceptData }

export default function ConceptSummary({ data }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const { conceptSummary } = data

  return (
    <section className="seah-card p-6 mb-6 animate-slide-up">
      <h2 className="section-title">
        <span>💡</span> 단원 핵심 개념 정리
      </h2>
      <p className="text-gray-400 text-sm mb-5">{conceptSummary.unit}</p>

      {/* Main concepts accordion */}
      <div className="space-y-3 mb-5">
        {conceptSummary.mainConcepts.map((mc, i) => (
          <div key={i} className="bg-blue-50 border border-blue-100 rounded-xl overflow-hidden">
            <button
              className="w-full flex items-center justify-between p-4 text-left hover:bg-blue-100 transition-all"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              <span className="font-bold text-blue-700 flex items-center gap-2">
                <span className="text-blue-400">◆</span> {mc.concept}
              </span>
              <span className="text-blue-400 text-lg">{openIndex === i ? '▲' : '▼'}</span>
            </button>
            {openIndex === i && (
              <div className="px-4 pb-4 border-t border-blue-100">
                <p className="text-gray-600 text-sm leading-relaxed mt-3 mb-3">{mc.explanation}</p>
                {mc.examples.length > 0 && (
                  <div>
                    <p className="text-blue-400 text-xs mb-2">예시</p>
                    <ul className="space-y-1">
                      {mc.examples.map((ex, j) => (
                        <li key={j} className="text-sm text-gray-600 flex gap-2">
                          <span className="text-blue-400 mt-0.5">›</span> {ex}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Key terms */}
      {conceptSummary.keyTerms.length > 0 && (
        <div className="mb-5">
          <h3 className="text-sm font-bold text-blue-600 mb-3">📚 핵심 용어</h3>
          <div className="grid gap-2 sm:grid-cols-2">
            {conceptSummary.keyTerms.map((kt, i) => (
              <div key={i} className="bg-purple-50 border border-purple-100 rounded-lg p-3">
                <span className="font-bold text-purple-600 text-sm">{kt.term}</span>
                <span className="text-gray-300 mx-2 text-xs">—</span>
                <span className="text-gray-600 text-sm">{kt.definition}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Formulas */}
      {conceptSummary.importantFormulas.length > 0 && (
        <div>
          <h3 className="text-sm font-bold text-blue-600 mb-3">⚡ 중요 공식·법칙</h3>
          <div className="space-y-2">
            {conceptSummary.importantFormulas.map((f, i) => (
              <div
                key={i}
                className="bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-2.5 text-sm font-mono text-yellow-800"
              >
                {f}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
