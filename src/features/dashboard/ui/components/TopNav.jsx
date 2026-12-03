import React from 'react'
import { toggleTheme } from '../../../../shared/state/themeSlice'
import { Bell, Menu, Moon, Search, Sun } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import onUserLogout from '../../apis/useLogout'
import { removeEmployee } from '../../../auth/state/auth/authSlice'
const TopNav = () => {
    let dispatch = useDispatch();
    let { mode } = useSelector((store) => store.theme)

    let handleLogout = async () => {
        try {
            await onUserLogout();
            localStorage.removeItem('accesstoken')
            dispatch(removeEmployee())
        } catch (error) {
            console.error('Unable to log out', error)
            window.alert('Unable to log out. Please try again.')
        }
    }

    return (
        <div className='flex justify-between py-3 px-4'>
            <div className='flex gap-2 items-center border p-3 border-solid rounded-xl border-zinc-500'>
                <Search />
                <input type="text" className='outline-none  ' placeholder='Search' />
            </div>
            <div className='flex gap-6 items-center'>
                {mode === 'dark' ? <Sun onClick={() => dispatch(toggleTheme())} /> : <Moon onClick={() => dispatch(toggleTheme())} />}
                <Bell />
                <Menu />
                <button onClick={() => handleLogout()} className='bg-[var(--primary)] px-3.5 py-2.5 rounded-xl cursor-pointer'>
                    Logout
                </button>
            </div>
        </div>
    )
}

export default TopNav