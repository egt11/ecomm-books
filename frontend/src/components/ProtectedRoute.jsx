import React, { useEffect } from 'react'
import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../context/AuthContext'

const ProtectedRoute = () => {
    const { loginInfo, loading } = useAuth()

    if (loading) return <div>Loading...</div>

    return loginInfo.role === 'admin'
        ? <Outlet />
        : <Navigate to="/" replace />
}

export default ProtectedRoute