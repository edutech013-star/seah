'use client'

interface Props {
  count: number
  onChange: (n: number) => void
  generateImages: boolean
  onToggleImages: (v: boolean) => void
}

const PRESETS = [3, 5, 10, 15, 20]

export default function ProblemCountSelector({ count, onChange, generateImages, onToggleImages }: Props) {
  return (
    <section className="seah-card p-6 mb-6">
      <h2 className="section-title">
        <span>🎯</span> 생성 설정
      </h2>

      {/* Count selector */}
      <div className="mb-5">
        <p className="text-sm text-blue-600 mb-3 font-semibold">생성할 문제 수</p>
        <div className="flex items-center gap-3">
          <button
            className="w-10 h-10 rounded-full bg-blue-100 border-2 border-blue-200 text-blue-700 font-bold text-lg hover:bg-blue-200 transition-all"
            onClick={() => onChange(Math.max(1, count - 1))}
          >
            −
          </button>

          <div className="flex-1 text-center">
            <span className="text-4xl font-black text-blue-600">{count}</span>
            <span className="text-blue-400 ml-1 text-sm">문제</span>
          </div>

          <button
            className="w-10 h-10 rounded-full bg-blue-100 border-2 border-blue-200 text-blue-700 font-bold text-lg hover:bg-blue-200 transition-all"
            onClick={() => onChange(Math.min(20, count + 1))}
          >
            +
          </button>
        </div>

        {/* Preset buttons */}
        <div className="flex gap-2 justify-center mt-3">
          {PRESETS.map((n) => (
            <button
              key={n}
              onClick={() => onChange(n)}
              className={`px-3 py-1 rounded-full text-sm font-bold transition-all border-2 ${
                count === n
                  ? 'bg-blue-500 border-blue-500 text-white'
                  : 'bg-blue-50 border-blue-200 text-blue-500 hover:bg-blue-100'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      {/* Image generation toggle */}
      <div className="border-t border-blue-100 pt-4">
        <label className="flex items-center justify-between cursor-pointer">
          <div>
            <p className="text-sm font-semibold text-gray-700">이미지 생성 (DALL-E 3)</p>
            <p className="text-xs text-gray-400 mt-0.5">
              문제에 그림이 있으면 유사 이미지도 생성 (추가 API 비용 발생)
            </p>
          </div>
          <div
            className={`relative w-12 h-6 rounded-full transition-all ${
              generateImages ? 'bg-blue-500' : 'bg-gray-200'
            }`}
            onClick={() => onToggleImages(!generateImages)}
          >
            <div
              className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${
                generateImages ? 'left-7' : 'left-1'
              }`}
            />
          </div>
        </label>
      </div>
    </section>
  )
}
