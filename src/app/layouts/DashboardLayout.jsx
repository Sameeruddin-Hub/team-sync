import React, { useEffect } from 'react'
import { Outlet } from 'react-router'
import { useSelector } from 'react-redux'
import AsideNav from '../../features/dashboard/ui/components/AsideNav'
import TopNav from '../../features/dashboard/ui/components/TopNav'

const DashboardLayout = () => {

    let { mode } = useSelector((store) => store.theme)

    useEffect(() => {
        if (mode === 'light') {
            document.body.classList.add('light')
        } else {
            document.body.classList.remove('light')

        }
    }, [mode])
    return (
        <div className='grid h-screen grid-cols-[250px_minmax(0,1fr)]'>
            <AsideNav />
            <div className='flex flex-col gap-4 overflow-y-auto'>
                <div><TopNav /></div>
                <div className=' flex-1 overflow-y-auto'>
                    <Outlet />

                </div>
            </div>
        </div>
    )
}

export default DashboardLayout