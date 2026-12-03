import { useTranslation } from 'react-i18next'
import { useSession } from '../session.jsx'
import { Problem, useAction } from '../ui.jsx'

export default function Start() {
  const { t } = useTranslation()
  const { start, ended } = useSession()
  const { busy, error, run } = useAction()
  return (
    <section className="start">
      <h1>{t('start.title')}</h1>
      <p className="lead">{t('start.intro')}</p>
      {ended && <p className="note" role="status">{t('start.ended')}</p>}
      <Problem error={error} />
      <div className="cards">
        {['employee', 'manager', 'hr'].map((role) => (
          <article key={role} className="panel">
            <h2>{t(`role.${role}`)}</h2>
            <p>{t(`start.${role}`)}</p>
            <button type="button" className="button" disabled={busy} onClick={() => run(() => start(role))}>{t('start.go', { role: t(`role.${role}`) })}</button>
          </article>
        ))}
      </div>
      {busy && <p role="status">{t('start.busy')}</p>}
    </section>
  )
}
