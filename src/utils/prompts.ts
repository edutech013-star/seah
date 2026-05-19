export const SUBJECTS = {
  korean: '국어',
  english: '영어',
  math: '수학',
  science: '과학',
  history: '역사',
} as const

export type SubjectKey = keyof typeof SUBJECTS

export interface Analysis {
  subject: string
  grade: string
  unit: string
  topic: string
  problemType: string
  difficulty: string
  hasImage: boolean
  imageDimension: '없음' | '2D' | '3D'
  keyConcepts: string[]
  problemSummary: string
  answerHints: string[]
}

export interface Problem {
  number: number
  type: string
  question: string
  options: string[] | null
  answer: string
  explanation: string
  needsImage: boolean
  imageDescription: string | null
  imageDimension: string | null
  imageUrl?: string | null
}

export interface KeyTerm {
  term: string
  definition: string
}

export interface MainConcept {
  concept: string
  explanation: string
  examples: string[]
}

export interface ConceptData {
  conceptSummary: {
    unit: string
    mainConcepts: MainConcept[]
    importantFormulas: string[]
    keyTerms: KeyTerm[]
  }
  fillInTheBlank: {
    number: number
    sentence: string
    answer: string
    hint: string
  }[]
}

export const getAnalyzePrompt = (subject: string) => `
당신은 한국 중학교 ${subject} 문제를 분석하는 전문 교육 AI입니다.
업로드된 문제 이미지를 정밀하게 분석하고 반드시 아래 JSON 형식으로만 응답하세요.

{
  "subject": "${subject}",
  "grade": "학년 (예: 중1, 중2, 중3, 알수없음)",
  "unit": "단원명",
  "topic": "주제/소주제",
  "problemType": "객관식|주관식|서술형|계산형|독해형|빈칸완성",
  "difficulty": "하|중|상",
  "hasImage": true또는false,
  "imageDimension": "없음|2D|3D",
  "keyConcepts": ["핵심개념1", "핵심개념2", "핵심개념3"],
  "problemSummary": "문제 내용 요약 2-3문장",
  "answerHints": ["힌트1", "힌트2"]
}

반드시 유효한 JSON만 반환하세요. 추가 설명 금지.
`

export const getGenerateProblemsPrompt = (analysis: Analysis, count: number) => `
당신은 한국 중학교 ${analysis.subject} 전문 교사입니다.
아래 분석된 문제와 유사한 문제를 정확히 ${count}개 생성해주세요.

## 원본 문제 정보
- 과목: ${analysis.subject}
- 학년: ${analysis.grade}
- 단원: ${analysis.unit}
- 주제: ${analysis.topic}
- 유형: ${analysis.problemType}
- 난이도: ${analysis.difficulty}
- 핵심 개념: ${analysis.keyConcepts.join(', ')}
- 이미지 차원: ${analysis.imageDimension}

## 생성 규칙
1. 원본과 동일한 유형·난이도로 생성
2. 각 문제는 핵심 개념을 직접 테스트
3. 이미지가 필요할 경우 needsImage: true, imageDimension: "${analysis.imageDimension}", 이미지 설명 포함
4. 객관식은 보기 5개 반드시 포함 (①②③④⑤ 형식)
5. 실제 중학교 시험 문체 사용
6. 각 문제마다 명확한 해설 포함

반드시 아래 JSON 형식으로만 반환하세요:
{
  "problems": [
    {
      "number": 1,
      "type": "객관식|주관식|서술형|계산형",
      "question": "문제 전체 내용",
      "options": ["①내용", "②내용", "③내용", "④내용", "⑤내용"] 또는 null,
      "answer": "정답",
      "explanation": "상세 해설 2-3문장",
      "needsImage": true또는false,
      "imageDescription": "필요한 경우 이미지 설명, 불필요하면 null",
      "imageDimension": "${analysis.imageDimension}" 또는 null
    }
  ]
}

반드시 유효한 JSON만 반환하세요. 추가 설명 금지.
`

export const getConceptPrompt = (analysis: Analysis) => `
당신은 한국 중학교 ${analysis.subject} 전문 교사입니다.
아래 문제 정보를 바탕으로 해당 단원의 핵심 개념 정리와 빈칸 문제 10개를 생성해주세요.

## 문제 정보
- 과목: ${analysis.subject}
- 단원: ${analysis.unit}
- 주제: ${analysis.topic}
- 핵심 개념: ${analysis.keyConcepts.join(', ')}

반드시 아래 JSON 형식으로만 반환하세요:
{
  "conceptSummary": {
    "unit": "단원명",
    "mainConcepts": [
      {
        "concept": "개념명",
        "explanation": "개념 설명 3-5문장",
        "examples": ["예시1", "예시2"]
      }
    ],
    "importantFormulas": ["공식1", "공식2"],
    "keyTerms": [{"term": "용어", "definition": "정의"}]
  },
  "fillInTheBlank": [
    {
      "number": 1,
      "sentence": "빈칸을 _____로 표시한 문장",
      "answer": "정답",
      "hint": "힌트"
    }
  ]
}

빈칸 문제는 반드시 정확히 10개 생성하세요.
반드시 유효한 JSON만 반환하세요. 추가 설명 금지.
`
