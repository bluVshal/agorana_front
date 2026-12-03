import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { range } from '../i18n.js'
import { useLoad, useSession } from '../session.jsx'
import { Loaded, Pill, Problem, useAction } from '../ui.jsx'

export default function Assistant() {
  const { t } = useTranslation()
  const status = useLoad('/assistant')
  return (
    <>
      <h1>{t('nav.assistant')}</h1>
      <p className="muted">{t('assistant.intro')}</p>
      <Loaded of={status}>{({ available }) => (available ? <Chat /> : <Video />)}</Loaded>
    </>
  )
}

/** Shown online, where no AI runs. */
function Video() {
  const { t } = useTranslation()
  return (
    <>
      <p className="note">{t('assistant.off')}</p>
      <video className="demo-video" controls muted playsInline preload="metadata" poster="/assistant-demo.png" width="1280" height="800" src="/assistant-demo.webm" aria-label={t('assistant.video')}>
        <a href="/assistant-demo.webm">{t('assistant.video')}</a>
      </video>
      <p className="muted">{t('assistant.videoText')}</p>
    </>
  )
}

function Chat() {
  const { t, i18n } = useTranslation()
  const { api } = useSession()
  const [question, setQuestion] = useState('')
  const [history, setHistory] = useState([])
  const { busy, error, run } = useAction()
  const last = useRef(null)
  useEffect(() => { last.current?.scrollIntoView({ block: 'nearest' }) }, [history, busy])

  const ask = (text) => run(async () => {
    const answer = await api('/assistant', { method: 'POST', body: { question: text, lang: i18n.language } })
    setHistory((all) => [...all, { id: crypto.randomUUID(), question: text, answer }])
    setQuestion('')
  })
  return (
    <>
      <p className="note">{t('assistant.notice')}</p>
      <div className="chat" aria-live="polite">
        {history.map((h) => (
          <div key={h.id} className="turn">
            <p className="asked"><span className="hidden">{t('assistant.you')}: </span>{h.question}</p>
            <div className="panel"><Answer a={h.answer} /></div>
          </div>
        ))}
        {busy && <p role="status">{t('assistant.thinking')}</p>}
        <div ref={last} />
      </div>
      <Problem error={error} />
      <form className="askbar" onSubmit={(e) => { e.preventDefault(); if (question.trim()) ask(question.trim()) }}>
        <label className="hidden" htmlFor="question">{t('assistant.label')}</label>
        <input id="question" maxLength={400} value={question} placeholder={t('assistant.label')} onChange={(e) => setQuestion(e.target.value)} />
        <button className="button" disabled={busy || !question.trim()}>{t('assistant.ask')}</button>
      </form>
      <div className="row examples" role="group" aria-label={t('assistant.examples')}>
        {[1, 2, 3, 4].map((n) => <button key={n} type="button" className="button quiet" disabled={busy} onClick={() => ask(t(`assistant.example${n}`))}>{t(`assistant.example${n}`)}</button>)}
      </div>
    </>
  )
}

function Answer({ a }) {
  const { t } = useTranslation()
  if (a.type === 'rules') {
    return a.rules.map((r, i) => (
      <blockquote key={i}>
        <strong>{r.heading}</strong>
        <p>{r.text}</p>
        <footer><Link to={`/rules#${r.slug}`}>{t('assistant.source', { page: r.page })}</Link></footer>
      </blockquote>
    ))
  }
  if (a.type === 'balance') return <ul>{a.balances.map((b) => <li key={b.kind}>{t(`kind.${b.kind}`)}: <strong>{t('home.left', { count: b.left })}</strong> {t('home.of', { total: b.total, year: b.year })}</li>)}</ul>
  if (a.type === 'requests') {
    if (!a.requests.length) return <p>{t('leave.none')}</p>
    return (
      <>
        <ul>{a.requests.map((r, i) => <li key={i}>{t(`kind.${r.kind}`)}: {range(r.start_date, r.end_date)} <Pill status={r.status} /></li>)}</ul>
        <Link to="/leave">{t('nav.leave')}</Link>
      </>
    )
  }
  if (a.type === 'away') {
    return (
      <>
        <p><strong>{range(a.start, a.end)}</strong></p>
        {a.away.length ? <ul>{a.away.map((p, i) => <li key={i}>{p.first_name} {p.last_name}: {range(p.start_date, p.end_date)}</li>)}</ul> : <p>{t('leave.nobody')}</p>}
      </>
    )
  }
  if (a.type === 'draft') return <Draft a={a} />
  if (a.type === 'unknown') return <p>{t('assistant.unknown')} <Link to="/rules">{t('nav.rules')}</Link></p>
  return <p>{t(`assistant.${a.type === 'need_dates' ? `dates_${a.for}` : a.type}`)}</p>
}

/** The assistant only prepares a request. The person checks it and sends it. */
function Draft({ a }) {
  const { t } = useTranslation()
  const { api, loadMe } = useSession()
  const [sent, setSent] = useState(false)
  const { busy, error, run } = useAction()
  const problem = error ?? (a.problem && !sent ? a.problem : null)
  const send = async () => {
    if (await run(() => api('/leave', { method: 'POST', body: { kind: a.kind, start: a.start, end: a.end } }))) {
      setSent(true)
      loadMe()
    }
  }
  return (
    <>
      <h2>{t('assistant.draft')}</h2>
      <p><strong>{t(`kind.${a.kind}`)}</strong>: {range(a.start, a.end)}</p>
      {a.days && (
        <>
          <p>{t('leave.days', { count: a.days })} · {t('leave.after', { count: a.left_after })}</p>
          <p>{a.away.length ? `${t('leave.away')}: ${a.away.map((p) => `${p.first_name} ${p.last_name}`).join(', ')}` : t('leave.nobody')}</p>
        </>
      )}
      <Problem error={problem} />
      {sent ? <p className="note ok" role="status">{t('leave.sent')}</p> : (
        <div className="row">
          {!a.problem && <button type="button" className="button" disabled={busy} onClick={send}>{t('leave.send')}</button>}
          <Link to="/leave">{t('assistant.form')}</Link>
        </div>
      )}
      {!sent && !a.problem && <p className="muted">{t('assistant.check')}</p>}
    </>
  )
}
