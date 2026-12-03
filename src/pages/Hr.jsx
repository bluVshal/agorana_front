import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { when } from '../i18n.js'
import { useLoad, useSession } from '../session.jsx'
import { Dialog, Field, Loaded, Problem, useAction } from '../ui.jsx'

const fullName = (p) => `${p.first_name} ${p.last_name}`
const plain = (s) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export function Staff() {
  const { t } = useTranslation()
  const load = useLoad('/staff')
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(null) // a person, or 'new'
  const close = () => setOpen(null)
  const saved = () => { close(); load.reload() }
  return (
    <>
      <div className="row between"><h1>{t('nav.staff')}</h1><button type="button" className="button" onClick={() => setOpen('new')}>{t('staff.add')}</button></div>
      <Field label={t('staff.search')}><input type="search" value={search} onChange={(e) => setSearch(e.target.value)} /></Field>
      <Loaded of={load}>
        {(people) => (
          <>
            <div className="scroll" tabIndex={0} role="region" aria-label={t('nav.staff')}>
              <table>
                <thead><tr>{['name', 'job', 'department', 'manager', 'left'].map((k) => <th key={k} scope="col">{t(`staff.${k}`)}</th>)}<th><span className="hidden">{t('staff.edit')}</span></th></tr></thead>
                <tbody>
                  {people.filter((p) => plain(`${fullName(p)} ${p.job} ${p.department}`).includes(plain(search.trim()))).map((p) => (
                    <tr key={p.id} className={p.active ? '' : 'faded'}>
                      <th scope="row">{fullName(p)}{!p.active && <small> ({t('staff.inactive')})</small>}</th>
                      <td>{p.job}</td><td>{p.department}</td><td>{p.manager ?? '–'}</td><td className="num">{p.annual_left}</td>
                      <td><button type="button" className="link" onClick={() => setOpen(p)}>{t('staff.edit')}<span className="hidden"> {fullName(p)}</span></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {open === 'new' && <AddPerson people={people} onClose={close} onSaved={saved} />}
            {open && open !== 'new' && <EditPerson person={open} people={people} onClose={close} onSaved={saved} />}
          </>
        )}
      </Loaded>
    </>
  )
}

function ManagerSelect({ people, value, onChange, required }) {
  const { t } = useTranslation()
  return (
    <Field label={t('staff.manager')}>
      <select value={value} required={required} onChange={(e) => onChange(e.target.value)}>
        <option value="">–</option>
        {people.filter((p) => p.active && p.role !== 'employee').map((p) => <option key={p.id} value={p.id}>{fullName(p)}</option>)}
      </select>
    </Field>
  )
}

function AddPerson({ people, onClose, onSaved }) {
  const { t } = useTranslation()
  const { api } = useSession()
  const { busy, error, run } = useAction()
  const [f, setF] = useState({ first_name: '', last_name: '', email: '', job: '', department: '', manager_id: '', start_date: '' })
  const text = (key, label, type = 'text') => <Field label={t(`staff.${label}`)}><input type={type} required maxLength={80} value={f[key]} onChange={(e) => setF({ ...f, [key]: e.target.value })} /></Field>
  const save = async (e) => {
    e.preventDefault()
    if (await run(() => api('/staff', { method: 'POST', body: { ...f, manager_id: Number(f.manager_id) } }))) onSaved()
  }
  return (
    <Dialog title={t('staff.add')} onClose={onClose}>
      <form onSubmit={save}>
        <div className="pair">{text('first_name', 'firstName')}{text('last_name', 'lastName')}</div>
        {text('email', 'email', 'email')}
        <div className="pair">{text('job', 'job')}{text('department', 'department')}</div>
        <div className="pair"><ManagerSelect people={people} required value={f.manager_id} onChange={(v) => setF({ ...f, manager_id: v })} />{text('start_date', 'startDate', 'date')}</div>
        <Problem error={error} />
        <button className="button" disabled={busy}>{t('save')}</button>
      </form>
    </Dialog>
  )
}

function EditPerson({ person, people, onClose, onSaved }) {
  const { t } = useTranslation()
  const { api, me, loadMe } = useSession()
  const { busy, error, run } = useAction()
  const own = person.id === me.id
  const start = { job: person.job, department: person.department, manager_id: person.manager_id ?? '', annual_days: person.annual_days, carried_days: person.carried_days, sick_days: person.sick_days }
  const [f, setF] = useState(start)
  const send = async (body) => {
    if (!Object.keys(body).length) return onClose()
    if (await run(() => api(`/staff/${person.id}`, { method: 'PATCH', body }))) {
      onSaved()
      if (own) loadMe()
    }
  }
  // Only what changed is sent.
  const save = (e) => {
    e.preventDefault()
    const body = {}
    for (const key of Object.keys(f)) {
      if (String(f[key]) !== String(start[key]) && f[key] !== '') body[key] = ['job', 'department'].includes(key) ? f[key] : Number(f[key])
    }
    send(body)
  }
  const number = (key, label, max) => <Field label={t(`staff.${label}`)}><input type="number" min={0} max={max} required disabled={own} value={f[key]} onChange={(e) => setF({ ...f, [key]: e.target.value })} /></Field>
  return (
    <Dialog title={fullName(person)} onClose={onClose}>
      <form onSubmit={save}>
        <p className="muted">{person.email}</p>
        <div className="pair">
          <Field label={t('staff.job')}><input required maxLength={80} value={f.job} onChange={(e) => setF({ ...f, job: e.target.value })} /></Field>
          <Field label={t('staff.department')}><input required maxLength={80} value={f.department} onChange={(e) => setF({ ...f, department: e.target.value })} /></Field>
        </div>
        <ManagerSelect people={people.filter((p) => p.id !== person.id)} value={f.manager_id} onChange={(v) => setF({ ...f, manager_id: v })} />
        <div className="three">{number('annual_days', 'annual', 60)}{number('carried_days', 'carried', 10)}{number('sick_days', 'sick', 60)}</div>
        <Problem error={error} />
        <div className="row between">
          <button className="button" disabled={busy}>{t('save')}</button>
          {!own && (person.active
            ? <button type="button" className="link" disabled={busy} onClick={() => window.confirm(t('staff.sure')) && send({ active: false })}>{t('staff.deactivate')}</button>
            : <button type="button" className="link" disabled={busy} onClick={() => send({ active: true })}>{t('staff.reactivate')}</button>)}
        </div>
      </form>
    </Dialog>
  )
}

export function Activity() {
  const { t } = useTranslation()
  const load = useLoad('/activity')
  return (
    <>
      <h1>{t('activity.title')}</h1>
      <p className="muted">{t('activity.intro')}</p>
      <Loaded of={load}>
        {(rows) => (rows.length === 0 ? <p className="muted">{t('activity.none')}</p> : (
          <ul className="list">{rows.map((r) => <li key={r.id} className="panel"><strong>{r.actor}</strong> {t(`activity.${r.action}`)}: {r.about} <span className="muted">· {when(r.created_at)}</span></li>)}</ul>
        ))}
      </Loaded>
    </>
  )
}
