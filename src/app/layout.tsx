import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '세아의 오답노트',
  description: '문제 사진을 업로드하면 AI가 유사 문제를 만들어주는 스마트 학습 도구',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full">
        {children}
      </body>
    </html>
  )
}
