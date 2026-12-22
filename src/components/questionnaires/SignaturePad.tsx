import { useEffect, useRef, type PointerEvent } from 'react'

import { useTranslation } from '../../hooks/useTranslation'

const WIDTH = 600
const HEIGHT = 200

interface SignaturePadProps {
  label: string
  value: string
  invalid?: boolean
  onChange: (value: string) => void
}

/**
 * A drawn signature: pointer events cover mouse, pen and finger alike. The answer is the
 * canvas as a PNG data URL; the server checks the format and size.
 */
export default function SignaturePad({ label, value, invalid, onChange }: SignaturePadProps) {
  const { t } = useTranslation()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const drawing = useRef(false)
  const drawn = useRef(false)

  // a signature restored from the draft is shown on the canvas, so it can be kept or redone
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !value || drawn.current) return
    const context = canvas.getContext('2d')
    if (!context || typeof Image === 'undefined') return
    const image = new Image()
    image.onload = () => context.drawImage?.(image, 0, 0, WIDTH, HEIGHT)
    image.src = value
    // only the first value matters: later ones come from this canvas itself
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const point = (event: PointerEvent<HTMLCanvasElement>) => {
    const canvas = event.currentTarget
    const rect = canvas.getBoundingClientRect()
    return {
      x: ((event.clientX - rect.left) * WIDTH) / (rect.width || WIDTH),
      y: ((event.clientY - rect.top) * HEIGHT) / (rect.height || HEIGHT),
    }
  }

  const context = () => {
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx) return null
    ctx.lineWidth = 3
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    // ink on white paper in both themes: the drawing ends up in a printed PDF
    ctx.strokeStyle = 'black'
    return ctx
  }

  const start = (event: PointerEvent<HTMLCanvasElement>) => {
    const ctx = context()
    if (!ctx) return
    event.preventDefault()
    event.currentTarget.setPointerCapture?.(event.pointerId)
    drawing.current = true
    const { x, y } = point(event)
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + 0.1, y + 0.1)
    ctx.stroke()
  }

  const move = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return
    const ctx = context()
    if (!ctx) return
    const { x, y } = point(event)
    ctx.lineTo(x, y)
    ctx.stroke()
  }

  const finish = () => {
    if (!drawing.current) return
    drawing.current = false
    drawn.current = true
    const canvas = canvasRef.current
    if (canvas) onChange(canvas.toDataURL('image/png'))
  }

  const clear = () => {
    const canvas = canvasRef.current
    canvas?.getContext('2d')?.clearRect(0, 0, WIDTH, HEIGHT)
    drawn.current = true
    onChange('')
  }

  return (
    <div>
      <canvas
        ref={canvasRef}
        width={WIDTH}
        height={HEIGHT}
        aria-label={label}
        aria-invalid={invalid || undefined}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={finish}
        onPointerCancel={finish}
        onPointerLeave={finish}
        className="block h-auto w-full max-w-[600px] cursor-crosshair touch-none rounded-xl border border-dashed border-[var(--workspace-line)] bg-white"
        style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}
      />
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-[var(--workspace-muted)]">{t('questionnairePage.signature.hint')}</p>
        <button type="button" onClick={clear} disabled={!value} className="ui-button ui-button-secondary disabled:opacity-50">
          {t('questionnairePage.signature.clear')}
        </button>
      </div>
    </div>
  )
}
