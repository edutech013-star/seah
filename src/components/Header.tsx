'use client'

const WhiteCat = () => (
  <svg width="160" height="160" viewBox="0 0 160 160" className="animate-float drop-shadow-lg">
    {/* 꼬리 */}
    <path
      d="M 108 130 Q 140 120 138 100 Q 136 85 120 90"
      fill="none"
      stroke="#e8e8e8"
      strokeWidth="10"
      strokeLinecap="round"
    />
    <path
      d="M 108 130 Q 140 120 138 100 Q 136 85 120 90"
      fill="none"
      stroke="white"
      strokeWidth="7"
      strokeLinecap="round"
    />

    {/* 몸통 */}
    <ellipse cx="80" cy="115" rx="38" ry="32" fill="#f0f0f0" />
    <ellipse cx="80" cy="115" rx="35" ry="29" fill="white" />

    {/* 배 무늬 */}
    <ellipse cx="80" cy="118" rx="18" ry="16" fill="#fafafa" stroke="#ececec" strokeWidth="1" />

    {/* 앞발 왼쪽 */}
    <ellipse cx="58" cy="143" rx="11" ry="8" fill="#f0f0f0" />
    <ellipse cx="58" cy="143" rx="9" ry="6" fill="white" />
    {/* 발가락 */}
    <ellipse cx="52" cy="147" rx="3" ry="2" fill="#f0f0f0" />
    <ellipse cx="58" cy="149" rx="3" ry="2" fill="#f0f0f0" />
    <ellipse cx="64" cy="147" rx="3" ry="2" fill="#f0f0f0" />

    {/* 앞발 오른쪽 */}
    <ellipse cx="102" cy="143" rx="11" ry="8" fill="#f0f0f0" />
    <ellipse cx="102" cy="143" rx="9" ry="6" fill="white" />
    {/* 발가락 */}
    <ellipse cx="96" cy="147" rx="3" ry="2" fill="#f0f0f0" />
    <ellipse cx="102" cy="149" rx="3" ry="2" fill="#f0f0f0" />
    <ellipse cx="108" cy="147" rx="3" ry="2" fill="#f0f0f0" />

    {/* 머리 */}
    <ellipse cx="80" cy="75" rx="36" ry="34" fill="#f0f0f0" />
    <ellipse cx="80" cy="75" rx="33" ry="31" fill="white" />

    {/* 귀 왼쪽 */}
    <polygon points="48,50 40,22 62,42" fill="#f0f0f0" />
    <polygon points="50,48 44,26 62,42" fill="white" />
    <polygon points="51,47 46,30 62,43" fill="#FFB3C6" opacity="0.6" />

    {/* 귀 오른쪽 */}
    <polygon points="112,50 120,22 98,42" fill="#f0f0f0" />
    <polygon points="110,48 116,26 98,42" fill="white" />
    <polygon points="109,47 114,30 98,43" fill="#FFB3C6" opacity="0.6" />

    {/* 눈 왼쪽 */}
    <ellipse cx="64" cy="72" rx="8" ry="9" fill="#a8d8f0" />
    <ellipse cx="64" cy="73" rx="5" ry="6" fill="#2d7ab5" />
    <ellipse cx="64" cy="73" rx="3" ry="4" fill="#1a1a2e" />
    <circle cx="66" cy="71" r="2" fill="white" opacity="0.9" />
    <circle cx="62" cy="74" r="1" fill="white" opacity="0.5" />

    {/* 눈 오른쪽 */}
    <ellipse cx="96" cy="72" rx="8" ry="9" fill="#a8d8f0" />
    <ellipse cx="96" cy="73" rx="5" ry="6" fill="#2d7ab5" />
    <ellipse cx="96" cy="73" rx="3" ry="4" fill="#1a1a2e" />
    <circle cx="98" cy="71" r="2" fill="white" opacity="0.9" />
    <circle cx="94" cy="74" r="1" fill="white" opacity="0.5" />

    {/* 코 */}
    <ellipse cx="80" cy="83" rx="4" ry="3" fill="#FFB3C6" />

    {/* 입 */}
    <path d="M 80 86 Q 74 91 70 89" stroke="#d4a0b0" fill="none" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M 80 86 Q 86 91 90 89" stroke="#d4a0b0" fill="none" strokeWidth="1.5" strokeLinecap="round" />

    {/* 수염 왼쪽 */}
    <line x1="44" y1="82" x2="68" y2="84" stroke="#ccc" strokeWidth="1.2" strokeLinecap="round" />
    <line x1="44" y1="87" x2="68" y2="86" stroke="#ccc" strokeWidth="1.2" strokeLinecap="round" />
    <line x1="46" y1="92" x2="68" y2="89" stroke="#ccc" strokeWidth="1.2" strokeLinecap="round" />

    {/* 수염 오른쪽 */}
    <line x1="116" y1="82" x2="92" y2="84" stroke="#ccc" strokeWidth="1.2" strokeLinecap="round" />
    <line x1="116" y1="87" x2="92" y2="86" stroke="#ccc" strokeWidth="1.2" strokeLinecap="round" />
    <line x1="114" y1="92" x2="92" y2="89" stroke="#ccc" strokeWidth="1.2" strokeLinecap="round" />

    {/* 볼 홍조 */}
    <ellipse cx="52" cy="84" rx="8" ry="5" fill="#FFB3C6" opacity="0.35" />
    <ellipse cx="108" cy="84" rx="8" ry="5" fill="#FFB3C6" opacity="0.35" />

    {/* 머리 위 작은 별 */}
    <polygon points="80,6 82,12 88,12 83,16 85,22 80,18 75,22 77,16 72,12 78,12" fill="#FFD166" opacity="0.85" />
  </svg>
)

export default function Header() {
  return (
    <header className="relative text-center py-10 overflow-hidden">
      {/* Character illustration */}
      <div className="flex justify-center mb-4">
        <WhiteCat />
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
