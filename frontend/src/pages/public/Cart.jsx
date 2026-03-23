import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Loading from '../../components/Loading'
import { getUser } from '../../services/userServices'

const Cart = () => {
    const { loginInfo, loading } = useAuth()
    const [user, setUser] = useState({})

    useEffect(() => {
        const fetchUser = async () => {
            const { id } = loginInfo
            const user = await getUser(id)
            setUser(user?.data?.user)
        }
        fetchUser()
    }, [])

    if (loading) return <Loading />

    return (
        <>
            <div>{user.firstName}</div>
            <div>{user.lastName}</div>
            <div>{user.email}</div>
        </>
    )
}

export default Cart