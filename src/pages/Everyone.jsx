import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { day, isoDay, month, range } from '../i18n.js'
import { useLoad, useSession } from '../session.jsx'
import { Field, Loaded, Pill, Problem, useAction } from '../ui.jsx'

export function Home() {
  const { t } = useTranslation()
  const { me } = useSession()
  const leave = useLoad('/leave')
  return (
    <>
      <h1>{t('home.hello', { name: me.first_name })}</h1>
      <p className="muted">{me.job} · {me.department}{me.manager && <> · {t('home.manager', { name: me.manager })}</>}</p>
      {me.waiting > 0 && <p className="note"><Link to="/approvals">{t('home.decide', { count: me.waiting })}</Link></p>}
      <div className="cards">
        {me.balances.map((b) => (
          <article key={b.kind} className="panel">
            <h2>{t(`kind.${b.kind}`)}</h2>
            <p className="big">{t('home.left', { count: b.left })}</p>
            <p className="muted">{t('home.of', { total: b.total, year: b.year })}</p>
            {b.pending > 0 && <p>{t('home.waitingDays', { count: b.pending })}</p>}
          </article>
        ))}
      </div>
      <p><Link className="button" to="/leave">{t('home.ask')}</Link></p>
      <h2>{t('home.next')}</h2>
      <Loaded of={leave}>
        {(rows) => {
          const next = rows.filter((r) => ['pending', 'approved'].includes(r.status) && r.end_date >= me.today).at(-1)
          return next ? <p>{t(`kind.${next.kind}`)}: {range(next.start_date, next.end_date)} <Pill status={next.status} /></p> : <p className="muted">{t('home.none')}</p>
        }}
      </Loaded>
    </>
  )
}

export function Leave() {
  const { t, i18n } = useTranslation()
  const { api, loadMe } = useSession()
  const mine = useLoad('/leave')
  const [form, setForm] = useState({ kind: 'annual', start: '', end: '', note: '' })
  const [preview, setPreview] = useState({ data: null, error: null })
  const [sent, setSent] = useState(false)
  const sending = useAction()
  const cancelling = useAction()
  const { kind, start, end, note } = form
  const set = (change) => { setSent(false); setForm((f) => ({ ...f, ...change })) }

  // The server works out the days each time the dates change.
  useEffect(() => {
    setPreview({ data: null, error: null })
    if (!start || !end) return
    let current = true
    const timer = setTimeout(() => {
      api('/leave/preview', { method: 'POST', body: { kind, start, end } })
        .then((data) => current && setPreview({ data, error: null }))
        .catch((error) => current && setPreview({ data: null, error }))
    }, 250)
    return () => { current = false; clearTimeout(timer) }
  }, [api, kind, start, end])

  const send = async (e) => {
    e.preventDefault()
    const ok = await sending.run(() => api('/leave', { method: 'POST', body: { kind, start, end, note: note || null } }))
    if (ok) {
      setForm({ kind: 'annual', start: '', end: '', note: '' })
      setSent(true)
    }
    mine.reload()
    loadMe()
  }
  const cancel = async (id) => {
    if (!window.confirm(t('leave.sure'))) return
    await cancelling.run(() => api(`/leave/${id}/cancel`, { method: 'POST' }))
    mine.reload()
    loadMe()
  }

  const p = preview.data
  return (
    <div className="two">
      <section>
        <h1>{t('leave.ask')}</h1>
        <form className="panel" onSubmit={send}>
          <Field label={t('leave.type')}>
            <select value={kind} onChange={(e) => set({ kind: e.target.value })}>
              {['annual', 'sick'].map((k) => <option key={k} value={k}>{t(`kind.${k}`)}</option>)}
            </select>
          </Field>
          <div className="pair">
            <Field label={t('leave.first')}><input type="date" required value={start} onChange={(e) => set({ start: e.target.value, end: end && end >= e.target.value ? end : e.target.value })} /></Field>
            <Field label={t('leave.last')}><input type="date" required min={start} value={end} onChange={(e) => set({ end: e.target.value })} /></Field>
          </div>
          <Field label={t('leave.note')} help={t('leave.noteHelp')}><textarea rows={2} maxLength={300} value={note} onChange={(e) => set({ note: e.target.value })} /></Field>
          <div aria-live="polite">
            {p && (
              <div className="note">
                <p><strong>{t('leave.days', { count: p.days })}</strong> · {t('leave.after', { count: p.left_after })}</p>
                {p.holidays.length > 0 && <p>{t('leave.holidays')}: {p.holidays.map((h) => `${h[i18n.language]} (${day(h.date)})`).join(', ')}</p>}
                <p>{p.away.length ? <>{t('leave.away')}: {p.away.map((a) => `${a.first_name} ${a.last_name}`).join(', ')}</> : t('leave.nobody')}</p>
              </div>
            )}
          </div>
          <Problem error={sending.error ?? preview.error} />
          <button type="submit" className="button" disabled={!p || sending.busy}>{t('leave.send')}</button>
          {sent && <p className="note ok" role="status">{t('leave.sent')}</p>}
        </form>
      </section>
      <section>
        <h2>{t('leave.mine')}</h2>
        <Problem error={cancelling.error} />
        <Loaded of={mine}>
          {(rows) => rows.length === 0 ? <p className="muted">{t('leave.none')}</p> : (
            <ul className="list">
              {rows.map((r) => (
                <li key={r.id} className="panel">
                  <div className="row between"><strong>{t(`kind.${r.kind}`)}</strong><Pill status={r.status} /></div>
                  <p>{range(r.start_date, r.end_date)} · {t('leave.days', { count: r.days })}</p>
                  {r.note && <p className="muted">{r.note}</p>}
                  {r.decided_by && <p className="muted">{t('leave.by', { name: r.decided_by })}{r.comment && `: ${r.comment}`}</p>}
                  {r.can_cancel && <button type="button" className="link" disabled={cancelling.busy} onClick={() => cancel(r.id)}>{t('leave.cancel')}</button>}
                </li>
              ))}
            </ul>
          )}
        </Loaded>
      </section>
    </div>
  )
}

export function Team() {
  const { t, i18n } = useTranslation()
  const { me } = useSession()
  const [first, setFirst] = useState(`${me.today.slice(0, 7)}-01`)
  const [year, m] = first.split('-').map(Number)
  const start = new Date(Date.UTC(year, m - 1, 1))
  const end = new Date(Date.UTC(year, m, 0))
  const load = useLoad(`/calendar?start=${first}&end=${isoDay(end)}`)
  const move = (by) => setFirst(isoDay(new Date(Date.UTC(year, m - 1 + by, 1))))
  const days = Array.from({ length: end.getUTCDate() }, (_, n) => new Date(Date.UTC(year, m - 1, n + 1)))
  const weekday = (d) => d.toLocaleDateString(i18n.language, { timeZone: 'UTC', weekday: 'narrow' })
  return (
    <>
      <h1>{t('team.title')}</h1>
      <p className="muted">{t('team.intro', { dept: me.department })}</p>
      <div className="row">
        <button type="button" className="button quiet still" onClick={() => move(-1)} aria-label={t('team.prev')}>←</button>
        <strong className="month" aria-live="polite">{month(isoDay(start))}</strong>
        <button type="button" className="button quiet still" onClick={() => move(1)} aria-label={t('team.next')}>→</button>
      </div>
      <Loaded of={load}>
        {({ away, holidays }) => {
          const names = [...new Set(away.map((a) => `${a.first_name} ${a.last_name}`))]
          const off = new Map(holidays.map((h) => [h.date, h[i18n.language]]))
          const kindOf = (d) => (off.has(isoDay(d)) ? 'holiday' : [0, 6].includes(d.getUTCDay()) ? 'weekend' : '')
          return (
            <>
              {names.length === 0 ? <p className="muted">{t('team.nobody')}</p> : (
                <div className="scroll" tabIndex={0} role="region" aria-label={t('team.title')}>
                  <table className="calendar">
                    <thead><tr><th scope="col">{t('staff.name')}</th>{days.map((d) => <th key={+d} scope="col" className={kindOf(d)}>{weekday(d)}<br />{d.getUTCDate()}</th>)}</tr></thead>
                    <tbody>
                      {names.map((name) => (
                        <tr key={name}>
                          <th scope="row">{name}</th>
                          {days.map((d) => {
                            const kind = kindOf(d)
                            const isAway = !kind && away.some((a) => `${a.first_name} ${a.last_name}` === name && a.start_date <= isoDay(d) && a.end_date >= isoDay(d))
                            return <td key={+d} className={isAway ? 'away' : kind}>{isAway && <span className="hidden">{t('team.away')}</span>}</td>
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <ul className="legend" aria-label={t('team.legend')}>
                {['away', 'holiday', 'weekend'].map((k) => <li key={k}><span className={`box ${k}`} />{t(`team.${k}`)}</li>)}
              </ul>
              {holidays.length > 0 && <ul>{holidays.map((h) => <li key={h.date}>{day(h.date)}: {h[i18n.language]}</li>)}</ul>}
            </>
          )
        }}
      </Loaded>
    </>
  )
}
