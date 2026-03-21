import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../context/AuthContext'
import Loading from './Loading'

const ProtectedRoute = () => {
    const { loginInfo, loading } = useAuth()

    if (loading) return <Loading />

    return loginInfo.role === 'admin'
        ? <Outlet />
        : <Navigate to="/" replace />
}

export default ProtectedRoute