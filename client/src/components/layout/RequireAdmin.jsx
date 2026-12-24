import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

function RequireAdmin() {
  const { admin, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return <div className="min-h-[60vh] flex items-center justify-center" role="status">Checking administrator session…</div>
  }
  if (!admin || admin.role !== 'admin') return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  return <Outlet />
}

export default RequireAdmin
