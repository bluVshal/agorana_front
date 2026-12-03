import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { errorText } from './i18n.js'

export function Problem({ error, onRetry }) {
  const { t } = useTranslation()
  if (!error) return null
  return (
    <div className="note note--error" role="alert">
      <p>{errorText(error)}</p>
      {onRetry && <button type="button" className="button quiet" onClick={onRetry}>{t('retry')}</button>}
    </div>
  )
}

/** Shows loading, then an error with a retry, then the content. */
export function Loaded({ of, children }) {
  const { t } = useTranslation()
  if (of.data) return <><Problem error={of.error} onRetry={of.reload} />{children(of.data)}</>
  if (of.error) return <Problem error={of.error} onRetry={of.reload} />
  return <p role="status">{t('loading')}</p>
}

export function Field({ label, help, children }) {
  return <label className="field"><span>{label}</span>{children}{help && <small>{help}</small>}</label>
}

export function Pill({ status }) {
  const { t } = useTranslation()
  return <span className={`pill pill--${status}`}>{t(`status.${status}`)}</span>
}

/** A window above the page. Escape closes it, and the keyboard stays inside it. */
export function Dialog({ title, onClose, children }) {
  const { t } = useTranslation()
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog ref={ref} aria-label={title} onCancel={(e) => { e.preventDefault(); onClose() }}>
      <div className="row between">
        <h2>{title}</h2>
        <button type="button" className="link" onClick={onClose}>{t('close')}</button>
      </div>
      {children}
    </dialog>
  )
}

/** Runs one action at a time and keeps its error. */
export function useAction() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const running = useRef(false)
  const run = async (work) => {
    if (running.current) return false
    running.current = true
    setBusy(true)
    setError(null)
    try {
      await work()
      return true
    } catch (e) {
      setError(e)
      return false
    } finally {
      running.current = false
      setBusy(false)
    }
  }
  return { busy, error, run }
}
