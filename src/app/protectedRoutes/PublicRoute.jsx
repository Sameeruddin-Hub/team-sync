import React from 'react'
import { store } from '../store'
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router'

const PublicRoute = () => {
    let { employee, isLoading } = useSelector((store) => store.auth)
    console.log(employee, isLoading)
    if (isLoading) return <h1> Loading....</h1>
    if (employee) {
        return <Navigate to={'/home'} />
    }

    return <Outlet />
}

export default PublicRoute