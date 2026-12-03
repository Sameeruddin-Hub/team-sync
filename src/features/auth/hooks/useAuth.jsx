import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { useDispatch } from 'react-redux'
import { loginEmployee } from '../state/auth/authAction'

export const useAuth = () => {
    let dispatch = useDispatch()
    let navigate = useNavigate()
    let { register, handleSubmit, reset, formState: { errors } } = useForm({ mode: 'onChange' })

    const onLoginSubmit = (data) => {
        dispatch(loginEmployee(data))
    }
    const onRegisterSubmit = (data) => {
        console.log(data)

    }




    return {
        register, handleSubmit, errors, navigate, onLoginSubmit, onRegisterSubmit
    }
}
