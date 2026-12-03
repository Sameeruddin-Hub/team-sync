import React from 'react'
import { useAuth } from '../../hooks/useAuth'


const Login = () => {
    let { register, handleSubmit, errors, navigate, onLoginSubmit } = useAuth()
    return (
        <div className='h-screen bg-[url(https://i.pinimg.com/1200x/e5/34/b3/e534b37d96c742e341384f3daf4bef2f.jpg)] bg-center bg-no-repeat bg-cover flex justify-center'>
            <div className='mt-30 min-w-[420px] h-fit flex flex-col bg-indigo-950 p-10 rounded-3xl'>
                <h2 className='text-3xl text-white'>Login to Your Account</h2>
                <form className='flex flex-col gap-8  mt-8' onSubmit={handleSubmit(onLoginSubmit)}>
                    <div className='flex flex-col gap-4'>
                        <div className='flex-col gap-1 flex'>
                            <label htmlFor="email" className=' block text-sm font-medium text-slate-100'>Email</label>
                            <input
                                {...register('email', {
                                    required: 'Email is required',
                                    minLength: {
                                        message: 'Give proper email address'
                                    }
                                })}
                                type="text" placeholder='You@example.com' className='w-full rounded-lg  px-3.5 py-2.5 text-sm border border-solid  border-slate-400 text-slate-100 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20' />
                            {errors.email && <p className='text-rose-500 text-ts'>{errors.email.message}</p>}
                        </div>
                        <div className='flex-col gap-1 flex'>
                            <label htmlFor="password" className=' block text-sm font-medium text-slate-100'>Password</label>
                            <input
                                {...register('password', {
                                    required: 'password is required',
                                    minLength: {
                                        value: 6,
                                        message: 'passowrd should be minimum 6 characters'
                                    }
                                })}
                                type="password" placeholder='Type your password' className='w-full rounded-lg  px-3.5 py-2.5 text-sm border border-solid  border-slate-400 text-slate-100 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20' />
                            {errors.password && <p className='text-rose-500 text-ts'>{errors.password.message}</p>}

                        </div>
                    </div>
                    <button type='submit' className='mt-4 bg-indigo-800 rounded-lg text-white text-md cursor-pointer py-2.5 px-3.5'>Loing to your account</button>

                </form>
                <p className='mt-4 text-slate-200'>Already have an account ? <span onClick={() => navigate('register')} className='text-indigo-300' >Register</span> </p>

            </div>
        </div>
    )
}

export default Login