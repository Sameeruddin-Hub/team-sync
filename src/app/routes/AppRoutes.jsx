import React, { useEffect } from 'react'
import { RouterProvider, createBrowserRouter } from 'react-router'
import AuthLayout from '../layouts/AuthLayout'
import Login from '../../features/auth/ui/pages/Login'
import Register from '../../features/auth/ui/pages/Register'
import DashboardLayout from '../layouts/DashboardLayout'
import Home from '../../features/dashboard/ui/pages/Home'
import { loginHydration } from '../../features/auth/state/auth/authAction'
import { useDispatch } from 'react-redux'
import PublicRoute from '../protectedRoutes/PublicRoute'
import ProtectedRoute from '../protectedRoutes/ProtectedRoute'
import { CommonRoutes } from './commonRoutes'
import RoleBasedRoute from '../protectedRoutes/RoleBasedRoute'
import { AdminRoutes } from './AdminRoutes'
import { employeeRoutes } from './employeeRoutes'


const AppRoutes = () => {
    let dispatch = useDispatch()
    useEffect(() => {
        (() => {
            dispatch(loginHydration());
        })()
    }, [])
    let router = createBrowserRouter([
        {
            path: '/',
            element: <PublicRoute />,
            children: [
                {
                    path: '',
                    element: <AuthLayout />,
                    children: [
                        {
                            path: '',
                            element: <Login />
                        },
                        {
                            path: 'register',
                            element: <Register />
                        }
                    ]
                }
            ]
        },
        {
            path: '/home',
            element: <ProtectedRoute />,
            children: [
                {
                    path: '',
                    element: <DashboardLayout />,
                    children: [
                        ...CommonRoutes,
                        {
                            element: <RoleBasedRoute allowedRoles={['admin']} />,
                            children: AdminRoutes,
                        },
                        {
                            element: <RoleBasedRoute allowedRoles={['employee']} />,
                            children: employeeRoutes
                        }
                    ]
                }
            ]
        }
    ])
    return <RouterProvider router={router} />
}

export default AppRoutes