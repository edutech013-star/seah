'use client'

import { useState, useRef } from 'react'
import Header from '@/components/Header'
import SubjectSelector from '@/components/SubjectSelector'
import ImageUploader from '@/components/ImageUploader'
import ProblemCountSelector from '@/components/ProblemCountSelector'
import LoadingSpinner from '@/components/LoadingSpinner'
import AnalysisResult from '@/components/AnalysisResult'
import ConceptSummary from '@/components/ConceptSummary'
import FillInTheBlank from '@/components/FillInTheBlank'
import GeneratedProblems from '@/components/GeneratedProblems'
import { Analysis, ConceptData, Problem, SubjectKey } from '@/utils/prompts'

type Phase = 'idle' | 'analyzing' | 'generating' | 'done' | 'error'

interface Results {
  analysis: Analysis
  problems: Problem[]
  concepts: ConceptData
}

export default function Home() {
  const [subject, setSubject] = useState<SubjectKey | null>(null)
  const [image, setImage] = useState<File | null>(null)
  const [count, setCount] = useState(5)
  const [generateImages, setGenerateImages] = useState(false)
  const [phase, setPhase] = useState<Phase>('idle')
  const [error, setError] = useState<string | null>(null)
  const [results, setResults] = useState<Results | null>(null)
  const resultsRef = useRef<HTMLDivElement>(null)

  const canGenerate = subject && image && phase === 'idle'

  const handleGenerate = async () => {
    if (!canGenerate) return
    setError(null)
    setResults(null)

    try {
      setPhase('analyzing')
      const formData = new FormData()
      formData.append('image', image)
      formData.append('subject', subject)

      const analyzeRes = await fetch('/api/analyze', { method: 'POST', body: formData })
      if (!analyzeRes.ok) {
        const err = await analyzeRes.json()
        throw new Error(err.error ?? '분석 실패')
      }
      const analysis: Analysis = await analyzeRes.json()

      setPhase('generating')
      const generateRes = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ analysis, count, generateImages }),
      })
      if (!generateRes.ok) {
        const err = await generateRes.json()
        throw new Error(err.error ?? '생성 실패')
      }
      const { problems, concepts } = await generateRes.json()

      setResults({ analysis, problems, concepts })
      setPhase('done')

      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 200)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : '알 수 없는 오류')
      setPhase('error')
    }
  }

  const handleReset = () => {
    setPhase('idle')
    setResults(null)
    setError(null)
  }

  return (
    <div className="min-h-screen pb-16">
      <div className="max-w-2xl mx-auto px-4">
        <Header />

        {/* Input section */}
        <SubjectSelector selected={subject} onSelect={setSubject} />
        <ImageUploader onUpload={setImage} uploaded={image} />
        <ProblemCountSelector
          count={count}
          onChange={setCount}
          generateImages={generateImages}
          onToggleImages={setGenerateImages}
        />

        {/* Generate button */}
        <div className="text-center mb-8">
          <button
            className="seah-btn px-10 py-4 text-lg"
            disabled={!canGenerate}
            onClick={handleGenerate}
          >
            ✨ 문제 생성하기 ✨
          </button>
          {!subject && (
            <p className="text-blue-300 text-sm mt-2">과목을 선택해주세요</p>
          )}
          {subject && !image && (
            <p className="text-blue-300 text-sm mt-2">문제 사진을 업로드해주세요</p>
          )}
        </div>

        {/* Loading */}
        {(phase === 'analyzing' || phase === 'generating') && (
          <LoadingSpinner phase={phase} />
        )}

        {/* Error */}
        {phase === 'error' && error && (
          <div className="seah-card p-6 mb-6 border-red-200 text-center animate-slide-up">
            <p className="text-red-500 font-bold text-lg mb-1">오류 발생</p>
            <p className="text-red-400 text-sm mb-4">{error}</p>
            <p className="text-gray-400 text-xs mb-4">
              OPENAI_API_KEY가 .env.local에 설정되어 있는지 확인해주세요
            </p>
            <button className="seah-btn px-6 py-2" onClick={handleReset}>
              다시 시도
            </button>
          </div>
        )}

        {/* Results */}
        {phase === 'done' && results && (
          <div ref={resultsRef} className="animate-slide-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-black text-blue-600">✦ 학습 결과</h2>
              <button
                className="text-sm text-blue-400 hover:text-blue-600 transition-all border-2 border-blue-200 px-4 py-1.5 rounded-full hover:bg-blue-50"
                onClick={handleReset}
              >
                🔄 새로 시작
              </button>
            </div>

            <AnalysisResult analysis={results.analysis} />
            <ConceptSummary data={results.concepts} />
            <FillInTheBlank data={results.concepts} />
            <GeneratedProblems problems={results.problems} />

            <div className="text-center py-8">
              <button className="seah-btn px-8 py-3" onClick={handleReset}>
                ✨ 새 문제 업로드하기
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center text-gray-300 text-xs py-4">
          세아의 오답노트 · Powered by GPT-4o
        </footer>
      </div>
    </div>
  )
}
