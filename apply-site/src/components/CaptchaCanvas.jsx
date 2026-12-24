import { useEffect, useRef } from 'react'
import { RotateCw } from 'lucide-react'

export function CaptchaCanvas({ code, onRefresh }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const w = canvas.width
    const h = canvas.height

    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(0, 0, w, h)

    // Colorful overlapping circles like the reference captcha
    const palette = [
      'rgba(182, 230, 56, 0.72)',
      'rgba(24, 210, 128, 0.68)',
      'rgba(255, 86, 86, 0.68)',
      'rgba(110, 88, 255, 0.68)',
      'rgba(255, 198, 46, 0.62)',
      'rgba(32, 184, 235, 0.60)',
    ]

    for (let i = 0; i < 6; i++) {
      const cx = 36 + Math.random() * (w - 72)
      const cy = 10 + Math.random() * (h - 20)
      const r = 10 + Math.random() * 14
      ctx.beginPath()
      ctx.fillStyle = palette[i % palette.length]
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.fill()
    }

    // Subtle soft blur strokes
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.08)'
    ctx.lineWidth = 1
    for (let i = 0; i < 2; i++) {
      ctx.beginPath()
      ctx.moveTo(12, 8 + Math.random() * (h - 16))
      ctx.bezierCurveTo(w * 0.35, Math.random() * h, w * 0.65, Math.random() * h, w - 12, 8 + Math.random() * (h - 16))
      ctx.stroke()
    }

    // Bold dark captcha text centered over the colorful circles
    ctx.font = '700 20px "Inter", "Segoe UI", sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#141414'

    const startX = w / 2 - ((code.length - 1) * 14) / 2
    for (let i = 0; i < code.length; i++) {
      const ch = code[i]
      ctx.save()
      const x = startX + i * 14
      const y = h / 2 + (i % 2 === 0 ? -1 : 1.5)
      ctx.translate(x, y)
      ctx.rotate(((Math.random() - 0.5) * 14 * Math.PI) / 180)
      ctx.fillText(ch, 0, 0)
      ctx.restore()
    }
  }, [code])

  return (
    <div className="captcha-visual-wrap">
      <canvas
        ref={canvasRef}
        width={136}
        height={38}
        className="captcha-canvas"
        aria-label="Security captcha image"
      />
      <button
        type="button"
        className="captcha-refresh-btn"
        onClick={onRefresh}
        title="Refresh Captcha"
        aria-label="Refresh captcha code"
      >
        <RotateCw size={15} strokeWidth={2.2} />
      </button>
    </div>
  )
}
