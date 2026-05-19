import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import { getGenerateProblemsPrompt, getConceptPrompt, Analysis, Problem } from '@/utils/prompts'

async function generateImageForProblem(
  openai: OpenAI,
  problem: Problem,
  subject: string,
  topic: string
): Promise<string | null> {
  if (!problem.needsImage || !problem.imageDimension || problem.imageDimension === '없음') {
    return null
  }

  const style =
    problem.imageDimension === '3D'
      ? '3D illustration with depth and shading, dimensional educational diagram'
      : '2D flat vector diagram, simple clean lines, educational illustration style'

  const prompt = `${style} for Korean middle school ${subject} problem about "${topic}". ${problem.imageDescription ?? ''}. White or light background. No text. Educational, clear, simple.`

  try {
    const res = await openai.images.generate({
      model: 'dall-e-3',
      prompt,
      size: '1024x1024',
      n: 1,
    })
    return res.data?.[0]?.url ?? null
  } catch {
    return null
  }
}

export async function POST(req: NextRequest) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

  try {
    const { analysis, count, generateImages } = (await req.json()) as {
      analysis: Analysis
      count: number
      generateImages: boolean
    }

    if (!analysis || !count) {
      return NextResponse.json({ error: '분석 데이터와 문제 수가 필요합니다.' }, { status: 400 })
    }

    const [problemsRes, conceptRes] = await Promise.all([
      openai.chat.completions.create({
        model: 'gpt-4o',
        messages: [{ role: 'user', content: getGenerateProblemsPrompt(analysis, count) }],
        response_format: { type: 'json_object' },
        max_tokens: 4000,
      }),
      openai.chat.completions.create({
        model: 'gpt-4o',
        messages: [{ role: 'user', content: getConceptPrompt(analysis) }],
        response_format: { type: 'json_object' },
        max_tokens: 3000,
      }),
    ])

    const problemsContent = problemsRes.choices[0].message.content
    const conceptContent = conceptRes.choices[0].message.content

    if (!problemsContent || !conceptContent) throw new Error('생성 결과가 없습니다.')

    const problemsData = JSON.parse(problemsContent)
    const conceptData = JSON.parse(conceptContent)

    let problems: Problem[] = problemsData.problems ?? []

    if (generateImages && analysis.imageDimension !== '없음') {
      problems = await Promise.all(
        problems.map(async (p) => ({
          ...p,
          imageUrl: await generateImageForProblem(openai, p, analysis.subject, analysis.topic),
        }))
      )
    }

    return NextResponse.json({ problems, concepts: conceptData })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : '알 수 없는 오류'
    console.error('[generate error]', message)
    return NextResponse.json({ error: `생성 중 오류: ${message}` }, { status: 500 })
  }
}
