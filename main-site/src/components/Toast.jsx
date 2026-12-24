import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'

export function ToastStack({ toasts, onDismiss }) {
  if (!toasts.length) return null
  return (
    <div className="toast-stack" aria-live="polite">
      {toasts.map((t) => {
        const Icon =
          t.type === 'error' ? AlertCircle : t.type === 'info' ? Info : CheckCircle2
        return (
          <div key={t.id} className={`toast-item toast-${t.type || 'success'}`}>
            <Icon size={18} />
            <div className="toast-body">
              {t.title && <strong>{t.title}</strong>}
              <span>{t.message}</span>
            </div>
            <button
              type="button"
              className="toast-close"
              onClick={() => onDismiss(t.id)}
              aria-label="Dismiss notification"
            >
              <X size={15} />
            </button>
          </div>
        )
      })}
    </div>
  )
}
