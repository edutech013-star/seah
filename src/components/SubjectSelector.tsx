'use client'

import { SubjectKey, SUBJECTS } from '@/utils/prompts'

const SUBJECT_STYLES: Record<SubjectKey, { bg: string; emoji: string; glow: string }> = {
  korean:  { bg: 'linear-gradient(135deg,#EF6DA3,#c84d83)', emoji: '📖', glow: '#EF6DA3' },
  english: { bg: 'linear-gradient(135deg,#4B9FE1,#2176c7)', emoji: '🌎', glow: '#4B9FE1' },
  math:    { bg: 'linear-gradient(135deg,#9B7FE8,#6b4fc8)', emoji: '📐', glow: '#9B7FE8' },
  science: { bg: 'linear-gradient(135deg,#5CC87A,#3a9e58)', emoji: '🔬', glow: '#5CC87A' },
  history: { bg: 'linear-gradient(135deg,#FF9F43,#d07020)', emoji: '🏛️', glow: '#FF9F43' },
}

interface Props {
  selected: SubjectKey | null
  onSelect: (s: SubjectKey) => void
}

export default function SubjectSelector({ selected, onSelect }: Props) {
  return (
    <section className="seah-card p-6 mb-6">
      <h2 className="section-title">
        <span>📚</span> 과목 선택
      </h2>
      <div className="flex flex-wrap gap-3 justify-center">
        {(Object.keys(SUBJECTS) as SubjectKey[]).map((key) => {
          const { bg, emoji, glow } = SUBJECT_STYLES[key]
          const isActive = selected === key
          return (
            <button
              key={key}
              className={`subject-btn ${isActive ? 'active' : ''}`}
              style={{
                background: bg,
                color: 'white',
                boxShadow: isActive ? `0 0 20px ${glow}88, 0 4px 16px ${glow}44` : '0 2px 8px rgba(0,0,0,0.1)',
              }}
              onClick={() => onSelect(key)}
            >
              <span className="mr-1">{emoji}</span>
              {SUBJECTS[key]}
            </button>
          )
        })}
      </div>
      {selected && (
        <p className="text-center text-sm text-blue-500 mt-3 font-medium">
          선택됨: <span className="font-bold text-blue-700">{SUBJECTS[selected]}</span>
        </p>
      )}
    </section>
  )
}
