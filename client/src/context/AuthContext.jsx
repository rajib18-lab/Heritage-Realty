import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  adminLogin,
  adminLogout,
  getCurrentAdmin,
  refreshCsrfToken,
  updateAdminPassword,
} from '../services/api.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null)
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    setLoading(true)
    try {
      const currentAdmin = await getCurrentAdmin()
      setAdmin(currentAdmin)
      await refreshCsrfToken()
    } catch {
      setAdmin(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { refresh() }, [refresh])

  const login = useCallback(async (credentials) => {
    const currentAdmin = await adminLogin(credentials)
    setAdmin(currentAdmin)
    return currentAdmin
  }, [])

  const logout = useCallback(async () => {
    try { await adminLogout() } finally { setAdmin(null) }
  }, [])

  const changePassword = useCallback((values) => updateAdminPassword(values), [])
  const value = useMemo(() => ({ admin, loading, login, logout, changePassword, refresh }), [admin, loading, login, logout, changePassword, refresh])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth must be used inside AuthProvider.')
  return value
}
