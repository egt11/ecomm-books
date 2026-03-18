import { jwtDecode } from "jwt-decode";
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(null)
    const [loginInfo, setLoginInfo] = useState({})
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const storedToken = localStorage.getItem('token')
        if (storedToken) {
            setToken(storedToken)
            setLoginInfo(jwtDecode(storedToken))
        }
        setLoading(false)
    }, [])

    const login = (newToken) => {
        setToken(newToken)
        setLoginInfo(jwtDecode(newToken))
        localStorage.setItem('token', newToken)
    }

    const logout = () => {
        setToken(null)
        setLoginInfo({})
        localStorage.removeItem('token')
    }

    return (
        <AuthContext.Provider value={{ token, login, logout, loginInfo, loading }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)