import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'

export function ToastStack({ toasts, onDismiss }) {
  if (!toasts.length) return null
  return (
    <div className="maya-toast-stack" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`maya-toast is-${t.type || 'success'}`}>
          {t.type === 'error' ? (
            <AlertCircle size={18} />
          ) : t.type === 'info' ? (
            <Info size={18} />
          ) : (
            <CheckCircle2 size={18} />
          )}
          <div className="maya-toast-body">
            {t.title && <strong>{t.title}</strong>}
            {t.message && <span>{t.message}</span>}
          </div>
          <button type="button" onClick={() => onDismiss(t.id)} aria-label="Dismiss">
            <X size={15} />
          </button>
        </div>
      ))}
    </div>
  )
}
