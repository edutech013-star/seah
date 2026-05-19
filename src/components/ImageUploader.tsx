'use client'

import { useCallback, useState } from 'react'

interface Props {
  onUpload: (file: File) => void
  uploaded: File | null
}

export default function ImageUploader({ onUpload, uploaded }: Props) {
  const [dragOver, setDragOver] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith('image/')) return
      onUpload(file)
      const reader = new FileReader()
      reader.onload = (e) => setPreview(e.target?.result as string)
      reader.readAsDataURL(file)
    },
    [onUpload]
  )

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  const handleRemove = () => {
    setPreview(null)
    onUpload(null as unknown as File)
  }

  return (
    <section className="seah-card p-6 mb-6">
      <h2 className="section-title">
        <span>📸</span> 문제 사진 업로드
      </h2>

      {preview ? (
        <div className="relative animate-slide-up">
          <img
            src={preview}
            alt="업로드된 문제"
            className="w-full max-h-80 object-contain rounded-xl border-2 border-blue-100"
          />
          <button
            onClick={handleRemove}
            className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold transition-all shadow-md"
            title="이미지 제거"
          >
            ✕
          </button>
          <p className="text-center text-sm text-blue-400 mt-2">
            📎 {uploaded?.name}
          </p>
        </div>
      ) : (
        <label
          className={`flex flex-col items-center justify-center border-2 border-dashed rounded-2xl py-14 cursor-pointer transition-all ${
            dragOver
              ? 'border-blue-400 bg-blue-50 scale-[1.01]'
              : 'border-blue-200 hover:border-blue-400 hover:bg-blue-50'
          }`}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
        >
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleChange}
          />
          <div className="text-5xl mb-3">{dragOver ? '🌟' : '📷'}</div>
          <p className="text-blue-600 font-semibold text-base">
            {dragOver ? '놓아주세요!' : '문제 사진을 끌어다 놓거나 클릭하세요'}
          </p>
          <p className="text-blue-300 text-sm mt-1">JPG, PNG, WEBP 지원</p>
        </label>
      )}
    </section>
  )
}
