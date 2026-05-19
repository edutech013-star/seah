import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import { getAnalyzePrompt, SUBJECTS, SubjectKey } from '@/utils/prompts'

export async function POST(req: NextRequest) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  try {
    const formData = await req.formData()
    const image = formData.get('image') as File
    const subjectKey = formData.get('subject') as SubjectKey

    if (!image || !subjectKey) {
      return NextResponse.json({ error: '이미지와 과목을 선택해주세요.' }, { status: 400 })
    }

    const subject = SUBJECTS[subjectKey] || subjectKey

    const bytes = await image.arrayBuffer()
    const base64 = Buffer.from(bytes).toString('base64')
    const mimeType = image.type || 'image/jpeg'

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: getAnalyzePrompt(subject) },
            {
              type: 'image_url',
              image_url: { url: `data:${mimeType};base64,${base64}`, detail: 'high' },
            },
          ],
        },
      ],
      response_format: { type: 'json_object' },
      max_tokens: 1000,
    })

    const content = response.choices[0].message.content
    if (!content) throw new Error('분석 결과가 없습니다.')

    const analysis = JSON.parse(content)
    return NextResponse.json(analysis)
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : '알 수 없는 오류'
    console.error('[analyze error]', message)
    return NextResponse.json({ error: `분석 중 오류: ${message}` }, { status: 500 })
  }
}
