import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { NavLink, Navigate, Outlet, Route, Routes, useLocation, useNavigate } from 'react-router'
import { Activity, Staff } from './pages/Hr.jsx'
import Assistant from './pages/Assistant.jsx'
import Approvals from './pages/Approvals.jsx'
import { Home, Leave, Team } from './pages/Everyone.jsx'
import Rules from './pages/Rules.jsx'
import Start from './pages/Start.jsx'
import { useSession } from './session.jsx'
import { Problem, useAction } from './ui.jsx'

const ROLES = ['employee', 'manager', 'hr']

function Language() {
  const { i18n } = useTranslation()
  return (
    <div className="switch" role="group" aria-label="Language / Langue">
      {[['en', 'English'], ['fr', 'Français']].map(([code, name]) => (
        <button key={code} type="button" lang={code} aria-label={name} aria-pressed={i18n.language === code} onClick={() => i18n.changeLanguage(code)}>{code.toUpperCase()}</button>
      ))}
    </div>
  )
}

function Layout() {
  const { t } = useTranslation()
  const { token, me, meError, loadMe, switchTo } = useSession()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const action = useAction()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  const change = (role) => action.run(async () => {
    await switchTo(role)
    navigate('/')
  })
  const links = me && [
    ['/', 'home'], ['/leave', 'leave'], ['/team', 'team'], ['/rules', 'rules'], ['/assistant', 'assistant'],
    ...(me.role !== 'employee' ? [['/approvals', 'approvals']] : []),
    ...(me.role === 'hr' ? [['/staff', 'staff'], ['/activity', 'activity']] : []),
  ]
  return (
    <>
      <div className="demo" role="note">{t('demo')}</div>
      <header>
        <div className="wrap row between">
          <strong className="brand">Agorana HR</strong>
          <div className="row">
            {me && (
              <label className="row viewas">
                <span>{t('role.viewAs')}</span>
                <select value={me.role} disabled={action.busy} onChange={(e) => change(e.target.value)}>
                  {ROLES.map((r) => <option key={r} value={r}>{t(`role.${r}`)}</option>)}
                </select>
              </label>
            )}
            <Language />
          </div>
        </div>
        {links && (
          <nav className="wrap" aria-label="Agorana HR">
            {links.map(([to, key]) => (
              <NavLink key={to} to={to} end={to === '/'}>
                {t(`nav.${key}`)}{key === 'approvals' && me.waiting > 0 && <span className="count">{me.waiting}</span>}
              </NavLink>
            ))}
          </nav>
        )}
      </header>
      <main className="wrap">
        <Problem error={action.error} />
        {!token ? <Start /> : me ? <Outlet key={me.id} /> : meError ? <Problem error={meError} onRetry={loadMe} /> : <p role="status">{t('loading')}</p>}
      </main>
    </>
  )
}

/** The server checks this too. Here it only avoids showing a page that would fail. */
function Only({ roles, children }) {
  const { me } = useSession()
  return roles.includes(me.role) ? children : <Navigate to="/" replace />
}

function NotFound() {
  const { t } = useTranslation()
  return <h1>{t('notFound')}</h1>
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="leave" element={<Leave />} />
        <Route path="team" element={<Team />} />
        <Route path="rules" element={<Rules />} />
        <Route path="assistant" element={<Assistant />} />
        <Route path="approvals" element={<Only roles={['manager', 'hr']}><Approvals /></Only>} />
        <Route path="staff" element={<Only roles={['hr']}><Staff /></Only>} />
        <Route path="activity" element={<Only roles={['hr']}><Activity /></Only>} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
