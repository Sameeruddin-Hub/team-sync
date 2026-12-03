import React from 'react'
import { useAuth } from '../../hooks/useAuth'

const Register = () => {
    let { register, handleSubmit, errors, navigate, onRegisterSubmit } = useAuth()
    return (
        <div className='h-screen flex overflow-hidden'>
            <div className='flex-1 grid grid-cols-2 bg-indigo-950'>
                <div className='h-full overflow-hidden '>
                    <img className='object-cover w-full h-full' src="https://i.pinimg.com/1200x/d1/2e/8e/d12e8e6856ef91f99b389648ae910e80.jpg" alt="" />
                </div>
                <div className='  flex flex-col items-center'>
                    <div className='bg-slate-900 min-w-[200px] w-[400px] rounded-2xl p-10 mt-30'>
                        <h1 className='text-xl text-white'>Register you Account </h1>
                        <form onSubmit={handleSubmit(onRegisterSubmit)} className='mt-6 flex flex-col gap-10'>
                            <div className='flex flex-col gap-4'>
                                <div className='flex flex-col gap-1'>
                                    <label htmlFor="name" className='block text-sm text-slate-100'>Name</label>
                                    <input
                                        {...register('name', {
                                            required: 'Name is required',
                                            minLength: {
                                                value: 8,
                                                message: 'Name should be minimum 8 charcters'
                                            }
                                        })}
                                        type="text" placeholder='Your Name here' className='py-2.5 px-3.5 text-md border border-slate-600 border-solid outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-600/20 rounded-lg text-white' />
                                    {errors.name && <p className='text-sm text-rose-500'>{errors.name.message}</p>}
                                </div>
                                <div className='flex flex-col gap-1'>
                                    <label htmlFor="email" className='block text-sm text-slate-100'>Email</label>
                                    <input
                                        {...register('email', {
                                            required: 'email is required',
                                            minLength: {

                                                message: 'Email should be @gmail'
                                            }
                                        })}
                                        type="text" placeholder='Email@gmail.com' className='py-2.5 px-3.5 text-md border border-slate-600 border-solid outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-600/20 rounded-lg text-white' />
                                    {errors.email && <p className='text-sm text-rose-500'>{errors.email.message}</p>}
                                </div> <div className='flex flex-col gap-1'>
                                    <label htmlFor="name" className='block text-sm text-slate-100'>Password</label>
                                    <input
                                        {...register('password', {
                                            required: 'password is required',
                                            minLength: {
                                                value: 6,
                                                message: 'password should be minimum 6 charcters'
                                            }
                                        })}
                                        type="text" placeholder='create your passowrd' className='py-2.5 px-3.5 text-md border border-slate-600 border-solid outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-600/20 rounded-lg text-white' />
                                    {errors.password && <p className='text-sm text-rose-500'>{errors.password.message}</p>}
                                </div>
                            </div>
                            <button type='submit' className='py-2.5 px-3.5 bg-purple-600 text-white rounded-lg text-md '>Register My Account</button>
                        </form>
                        <p className='text-sm mt-5 text-center text-slate-50'>Already have an Account ? <span onClick={() => navigate('/')} className='text-purple-400 cursor-pointer'>Login here</span></p>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Register