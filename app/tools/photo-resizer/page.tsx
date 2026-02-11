'use client'

import { useState, useRef, useCallback } from 'react'
import { Upload, Download, Image as ImageIcon, X, Maximize2, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react'
import Link from 'next/link'

const presets = [
  { name: 'Passport (35x45mm)', width: 413, height: 531 },
  { name: 'Stamp Size (20x25mm)', width: 236, height: 295 },
  { name: 'KUK Form (150x200px)', width: 150, height: 200 },
  { name: 'UPSC (110x140px)', width: 110, height: 140 },
  { name: 'Instagram (1080x1080)', width: 1080, height: 1080 },
  { name: 'Custom', width: 0, height: 0 },
]

export default function PhotoResizerPage() {
  const [image, setImage] = useState<string | null>(null)
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null)
  const [preset, setPreset] = useState(presets[0])
  const [customWidth, setCustomWidth] = useState(200)
  const [customHeight, setCustomHeight] = useState(200)
  const [quality, setQuality] = useState(90)
  const [zoom, setZoom] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const img = new Image()
        img.onload = () => {
          setOriginalImage(img)
          setImage(event.target?.result as string)
          setZoom(1)
          setPosition({ x: 0, y: 0 })
        }
        img.src = event.target?.result as string
      }
      reader.readAsDataURL(file)
    }
  }

  const getTargetDimensions = () => {
    if (preset.name === 'Custom') {
      return { width: customWidth, height: customHeight }
    }
    return { width: preset.width, height: preset.height }
  }

  const handleDownload = () => {
    if (!originalImage || !canvasRef.current) return

    const { width, height } = getTargetDimensions()
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = width
    canvas.height = height

    // Calculate crop area
    const targetRatio = width / height
    const imgRatio = originalImage.width / originalImage.height

    let sourceWidth, sourceHeight, sourceX, sourceY

    if (imgRatio > targetRatio) {
      sourceHeight = originalImage.height / zoom
      sourceWidth = sourceHeight * targetRatio
    } else {
      sourceWidth = originalImage.width / zoom
      sourceHeight = sourceWidth / targetRatio
    }

    sourceX = (originalImage.width - sourceWidth) / 2 - position.x * (originalImage.width / 100)
    sourceY = (originalImage.height - sourceHeight) / 2 - position.y * (originalImage.height / 100)

    // Clamp values
    sourceX = Math.max(0, Math.min(sourceX, originalImage.width - sourceWidth))
    sourceY = Math.max(0, Math.min(sourceY, originalImage.height - sourceHeight))

    ctx.drawImage(
      originalImage,
      sourceX, sourceY, sourceWidth, sourceHeight,
      0, 0, width, height
    )

    const link = document.createElement('a')
    link.download = `resized-photo-${width}x${height}.jpg`
    link.href = canvas.toDataURL('image/jpeg', quality / 100)
    link.click()
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const resetImage = () => {
    setZoom(1)
    setPosition({ x: 0, y: 0 })
  }

  const { width: targetWidth, height: targetHeight } = getTargetDimensions()

  return (
    <div className="min-h-screen bg-[var(--muted)]/20">
      <div className="container-wide py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/tools" className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] mb-2 inline-block">
            ← Back to Tools
          </Link>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 text-white">
              <ImageIcon className="w-6 h-6" />
            </div>
            Photo Resizer
          </h1>
          <p className="text-[var(--muted-foreground)] mt-2">
            Resize photos for exam forms, applications, and more
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Preview */}
          <div className="lg:col-span-2">
            <div className="bg-[var(--background)] rounded-2xl border border-[var(--border)] p-6">
              {!image ? (
                <label className="flex flex-col items-center justify-center h-80 border-2 border-dashed border-[var(--border)] rounded-xl cursor-pointer hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/10 transition-colors">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <Upload className="w-12 h-12 text-[var(--muted-foreground)] mb-4" />
                  <p className="font-medium mb-1">Click to upload an image</p>
                  <p className="text-sm text-[var(--muted-foreground)]">PNG, JPG, WEBP up to 10MB</p>
                </label>
              ) : (
                <div>
                  {/* Preview Area */}
                  <div 
                    className="relative mx-auto mb-4 overflow-hidden bg-[var(--muted)] rounded-lg cursor-move"
                    style={{ 
                      width: Math.min(targetWidth * 2, 400),
                      height: Math.min(targetHeight * 2, 400),
                      aspectRatio: `${targetWidth} / ${targetHeight}`
                    }}
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                  >
                    <img
                      src={image}
                      alt="Preview"
                      className="absolute w-full h-full object-cover"
                      style={{
                        transform: `scale(${zoom}) translate(${position.x}px, ${position.y}px)`,
                        transformOrigin: 'center',
                      }}
                      draggable={false}
                    />
                    <div className="absolute inset-0 border-2 border-white/50 pointer-events-none" />
                  </div>

                  {/* Controls */}
                  <div className="flex flex-wrap items-center justify-center gap-4 mb-4">
                    <button
                      onClick={() => setZoom(z => Math.max(1, z - 0.1))}
                      className="p-2 rounded-lg hover:bg-[var(--muted)] transition-colors"
                    >
                      <ZoomOut className="w-5 h-5" />
                    </button>
                    <input
                      type="range"
                      min="1"
                      max="3"
                      step="0.1"
                      value={zoom}
                      onChange={(e) => setZoom(parseFloat(e.target.value))}
                      className="w-32"
                    />
                    <button
                      onClick={() => setZoom(z => Math.min(3, z + 0.1))}
                      className="p-2 rounded-lg hover:bg-[var(--muted)] transition-colors"
                    >
                      <ZoomIn className="w-5 h-5" />
                    </button>
                    <button
                      onClick={resetImage}
                      className="p-2 rounded-lg hover:bg-[var(--muted)] transition-colors"
                    >
                      <RotateCcw className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => {
                        setImage(null)
                        setOriginalImage(null)
                      }}
                      className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-red-500 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="text-center text-sm text-[var(--muted-foreground)]">
                    Drag to adjust position, scroll to zoom
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Settings */}
          <div className="space-y-6">
            {/* Preset Selection */}
            <div className="bg-[var(--background)] rounded-2xl border border-[var(--border)] p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Maximize2 className="w-5 h-5 text-purple-500" />
                Output Size
              </h3>
              <div className="space-y-2">
                {presets.map((p) => (
                  <button
                    key={p.name}
                    onClick={() => setPreset(p)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                      preset.name === p.name
                        ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800'
                        : 'hover:bg-[var(--muted)]'
                    }`}
                  >
                    <div className="font-medium text-sm">{p.name}</div>
                    {p.width > 0 && (
                      <div className="text-xs text-[var(--muted-foreground)]">{p.width} × {p.height}px</div>
                    )}
                  </button>
                ))}
              </div>

              {preset.name === 'Custom' && (
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-[var(--muted-foreground)]">Width (px)</label>
                    <input
                      type="number"
                      value={customWidth}
                      onChange={(e) => setCustomWidth(parseInt(e.target.value) || 0)}
                      className="input mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-[var(--muted-foreground)]">Height (px)</label>
                    <input
                      type="number"
                      value={customHeight}
                      onChange={(e) => setCustomHeight(parseInt(e.target.value) || 0)}
                      className="input mt-1"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Quality */}
            <div className="bg-[var(--background)] rounded-2xl border border-[var(--border)] p-6">
              <h3 className="font-semibold mb-4">Quality: {quality}%</h3>
              <input
                type="range"
                min="10"
                max="100"
                value={quality}
                onChange={(e) => setQuality(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-[var(--muted-foreground)] mt-1">
                <span>Smaller file</span>
                <span>Higher quality</span>
              </div>
            </div>

            {/* Download Button */}
            <button
              onClick={handleDownload}
              disabled={!image}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download className="w-5 h-5" />
              Download Resized Photo
            </button>

            <p className="text-xs text-center text-[var(--muted-foreground)]">
              Output: {targetWidth} × {targetHeight}px • JPG format
            </p>
          </div>
        </div>

        {/* Hidden Canvas */}
        <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  )
}
