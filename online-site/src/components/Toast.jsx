import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'

export function ToastStack({ toasts, onDismiss }) {
  if (!toasts.length) return null
  return (
    <div className="toast-stack" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast-item is-${t.type || 'success'}`}>
          <div className="toast-icon">
            {t.type === 'error' ? (
              <AlertCircle size={18} />
            ) : t.type === 'info' ? (
              <Info size={18} />
            ) : (
              <CheckCircle2 size={18} />
            )}
          </div>
          <div className="toast-body">
            {t.title && <strong>{t.title}</strong>}
            {t.message && <span>{t.message}</span>}
          </div>
          <button type="button" className="toast-close" onClick={() => onDismiss(t.id)} aria-label="Dismiss notification">
            <X size={15} />
          </button>
        </div>
      ))}
    </div>
  )
}
