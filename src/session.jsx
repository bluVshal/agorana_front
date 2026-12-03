import { createContext, use, useCallback, useEffect, useMemo, useRef, useState } from 'react'

const BASE = import.meta.env.VITE_API_URL ?? ''
const KEY = 'agorana.token'

export class ApiError extends Error {
  constructor(status, error) {
    super(error?.message ?? 'unreachable')
    this.status = status
    this.code = error?.code ?? 'unreachable'
    this.params = error?.params ?? {}
  }
}

async function send(path, { method = 'GET', body, token } = {}) {
  const headers = {}
  if (token) headers.Authorization = `Bearer ${token}`
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  let response
  try {
    response = await fetch(`${BASE}/api${path}`, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) })
  } catch {
    throw new ApiError(0)
  }
  const data = await response.json().catch(() => null)
  if (!response.ok) throw new ApiError(response.status, data?.error)
  return data
}

const Context = createContext(null)
export const useSession = () => use(Context)

export function SessionProvider({ children }) {
  const [token, setToken] = useState(() => sessionStorage.getItem(KEY))
  const [ended, setEnded] = useState(false)
  const [me, setMe] = useState(null)
  const [meError, setMeError] = useState(null)
  const tokenRef = useRef(token)

  const keep = useCallback((value) => {
    tokenRef.current = value
    if (value) sessionStorage.setItem(KEY, value)
    else sessionStorage.removeItem(KEY)
    setMe(null)
    setMeError(null)
    setToken(value)
  }, [])

  const api = useCallback(async (path, options = {}) => {
    const used = tokenRef.current
    try {
      return await send(path, { ...options, token: used })
    } catch (e) {
      if (e.status === 401 && used && used === tokenRef.current) {
        setEnded(true)
        keep(null)
      }
      throw e
    }
  }, [keep])

  const start = useCallback(async (role) => {
    const { token: fresh } = await send('/demo', { method: 'POST', body: { role } })
    setEnded(false)
    keep(fresh)
  }, [keep])

  // Always inside the same private copy of the company.
  const switchTo = useCallback(async (role) => {
    const { token: fresh } = await api('/demo/switch', { method: 'POST', body: { role } })
    keep(fresh)
  }, [api, keep])

  const loadMe = useCallback(async () => {
    const used = tokenRef.current
    if (!used) return
    setMeError(null)
    try {
      const data = await api('/me')
      if (tokenRef.current === used) setMe(data)
    } catch (e) {
      if (tokenRef.current === used) setMeError(e)
    }
  }, [api])
  useEffect(() => { loadMe() }, [token, loadMe])

  const value = useMemo(() => ({ token, ended, me, meError, api, start, switchTo, loadMe }), [token, ended, me, meError, api, start, switchTo, loadMe])
  return <Context value={value}>{children}</Context>
}

/** Loads a path, and loads it again when the path changes or `reload` is called. */
export function useLoad(path) {
  const { api } = useSession()
  const [state, setState] = useState({ data: null, error: null })
  const latest = useRef(0)
  const reload = useCallback(async () => {
    const mine = ++latest.current
    try {
      const data = await api(path)
      if (mine === latest.current) setState({ data, error: null })
    } catch (error) {
      if (mine === latest.current) setState((s) => ({ ...s, error }))
    }
  }, [api, path])
  useEffect(() => {
    setState({ data: null, error: null })
    reload()
    return () => { latest.current++ }
  }, [reload])
  return { ...state, reload }
}
