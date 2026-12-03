import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { range } from '../i18n.js'
import { useLoad, useSession } from '../session.jsx'
import { Field, Loaded, Problem, useAction } from '../ui.jsx'

export default function Approvals() {
  const { t } = useTranslation()
  const { loadMe } = useSession()
  const load = useLoad('/approvals')
  const [done, setDone] = useState(null)
  const finished = (text) => {
    setDone(text)
    load.reload()
    loadMe()
  }
  return (
    <>
      <h1>{t('nav.approvals')}</h1>
      <p role="status" className={done ? 'note ok' : ''}>{done}</p>
      <Loaded of={load}>
        {(rows) => (rows.length === 0 ? <p className="muted">{t('approvals.none')}</p>
          : <ul className="list">{rows.map((r) => <Request key={r.id} r={r} onDone={finished} onStale={load.reload} />)}</ul>)}
      </Loaded>
    </>
  )
}

function Request({ r, onDone, onStale }) {
  const { t } = useTranslation()
  const { api } = useSession()
  const [comment, setComment] = useState('')
  const { busy, error, run } = useAction()
  const name = `${r.first_name} ${r.last_name}`
  const decide = async (approve) => {
    let status
    const ok = await run(async () => {
      ({ status } = await api(`/approvals/${r.id}`, { method: 'POST', body: { approve, comment: comment || null } }))
    })
    if (ok) onDone(`${name}: ${t(`approvals.done.${status}`)}`)
    else onStale()
  }
  return (
    <li className="panel">
      <div className="row between"><h2>{name}</h2><span className="muted">{r.department}</span></div>
      <p><strong>{t(`kind.${r.kind}`)}</strong>: {range(r.start_date, r.end_date)} · {t('leave.days', { count: r.days })}</p>
      {r.note && <p>“{r.note}”</p>}
      <p className="muted">{t('approvals.left', { count: r.left_if_approved })}</p>
      <p className="muted">{r.away.length ? `${t('leave.away')}: ${r.away.map((a) => `${a.first_name} ${a.last_name}`).join(', ')}` : t('leave.nobody')}</p>
      <Field label={t('approvals.comment')}><input maxLength={300} value={comment} onChange={(e) => setComment(e.target.value)} /></Field>
      <Problem error={error} />
      <div className="row">
        <button type="button" className="button" disabled={busy} onClick={() => decide(true)}>{t('approvals.approve')}<span className="hidden"> {name}</span></button>
        <button type="button" className="button quiet" disabled={busy} onClick={() => decide(false)}>{t('approvals.refuse')}<span className="hidden"> {name}</span></button>
      </div>
    </li>
  )
}
