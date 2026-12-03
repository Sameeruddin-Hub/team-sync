import React from 'react'
import { store } from '../store'
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router'

const ProtectedRoute = () => {
    let { employee, isLoading } = useSelector((store) => store.auth)
    console.log(employee, 'protected routes')
    if (isLoading) return <h1> Loading....</h1>
    if (!employee) {
        return <Navigate to={'/'} />
    }

    return <Outlet />
}

export default ProtectedRoute