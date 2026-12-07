import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router'
import { useLoad, useSession } from '../session.jsx'
import { Dialog, Field, Loaded, Problem, useAction } from '../ui.jsx'

const plain = (s) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export default function Rules() {
  const { t, i18n } = useTranslation()
  const { me } = useSession()
  const load = useLoad(`/policies?lang=${i18n.language}`)
  const [search, setSearch] = useState('')
  const { hash } = useLocation()
  // Links from the assistant point at one rule page.
  useEffect(() => {
    if (load.data && hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [load.data, hash])
  const [editing, setEditing] = useState(null)
  const wanted = plain(search.trim())
  return (
    <>
      <h1>{t('nav.rules')}</h1>
      <Field label={t('rules.search')}><input type="search" value={search} onChange={(e) => setSearch(e.target.value)} /></Field>
      <Loaded of={load}>
        {(pages) => {
          const shown = pages.map((p) => ({
            ...p, hits: p.sections.filter((s) => plain(`${p.title} ${s.heading} ${s.text}`).includes(wanted)),
          })).filter((p) => p.hits.length)
          if (!shown.length) return <p className="muted">{t('rules.none')}</p>
          return shown.map((p) => (
            <article key={p.slug} id={p.slug} className="panel rule">
              <div className="row between rule-head">
                <h2>{p.title}</h2>
                {me.role === 'hr' && <button type="button" className="link" onClick={() => setEditing(p)}>{t('rules.edit')}<span className="hidden"> {p.title}</span></button>}
              </div>
              {p.hits.map((s, i) => <section key={i}><h3>{s.heading}</h3><p>{s.text}</p></section>)}
            </article>
          ))
        }}
      </Loaded>
      {editing && <EditRule page={editing} lang={i18n.language} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); load.reload() }} />}
    </>
  )
}

function EditRule({ page, lang, onClose, onSaved }) {
  const { t } = useTranslation()
  const { api } = useSession()
  const [title, setTitle] = useState(page.title)
  const [sections, setSections] = useState(page.sections)
  const { busy, error, run } = useAction()
  const set = (i, change) => setSections((all) => all.map((s, n) => (n === i ? { ...s, ...change } : s)))
  const save = async (e) => {
    e.preventDefault()
    if (await run(() => api(`/policies/${page.slug}/${lang}`, { method: 'PUT', body: { title, sections } }))) onSaved()
  }
  return (
    <Dialog title={`${t('rules.edit')}: ${page.title} (${lang.toUpperCase()})`} onClose={onClose}>
      <form onSubmit={save}>
        <Field label={t('rules.pageTitle')}><input required maxLength={80} value={title} onChange={(e) => setTitle(e.target.value)} /></Field>
        {sections.map((s, i) => (
          <fieldset key={i}>
            <Field label={t('rules.heading')}><input required maxLength={80} value={s.heading} onChange={(e) => set(i, { heading: e.target.value })} /></Field>
            <Field label={t('rules.text')}><textarea required rows={3} maxLength={2000} value={s.text} onChange={(e) => set(i, { text: e.target.value })} /></Field>
          </fieldset>
        ))}
        <Problem error={error} />
        <div className="row"><button className="button" disabled={busy}>{t('save')}</button><button type="button" className="button quiet" onClick={onClose}>{t('cancel')}</button></div>
      </form>
    </Dialog>
  )
}
