import React from 'react'
import { Layers } from 'lucide-react'
import { NavLink } from 'react-router'
import NavigationTab from './NavigationTab'
import { useSelector } from 'react-redux'
import { adminNavigation, employeeNavigation } from '../../../../app/constants/navigations'

const AsideNav = () => {
    const employee = useSelector((state) => state.auth.employee)
    const role = typeof employee?.role === 'string' ? employee.role.toLowerCase() : ''
    const navigations = role === 'admin'
        ? adminNavigation
        : employeeNavigation


    return (
        <aside className='flex h-screen min-h-0 flex-col border-r border-[var(--br-card-)] bg-[var(--bg-card)] px-4 py-6'>
            <div className='flex items-center gap-3 px-2'>
                <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary)] text-white'>
                    <Layers size={21} />
                </div>
                <div className='min-w-0'>
                    <h1 className='truncate text-lg font-bold tracking-tight text-[var(--text-primary)]'>TeamSync</h1>
                    <p className='text-xs text-[var(--text-muted)]'>Workspace</p>
                </div>
            </div>

            <div className='mt-10'>
                <p className='px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]'>
                    Menu
                </p>
                <nav aria-label='Main navigation' className='mt-3 flex flex-col gap-1'>
                    {navigations.map((route) => (
                        <NavigationTab
                            key={route.path}
                            path={route.path}
                            icon={route.icon}
                            title={route.title}
                        >

                        </NavigationTab>
                    ))}
                </nav>
            </div>

            <div className='mt-auto rounded-2xl border border-[var(--br-card-)] bg-[var(--bg-main)] p-4'>
                <p className='text-sm font-semibold text-[var(--text-primary)]'>
                    {role === 'admin' ? 'Admin workspace' : role === 'employee' ? 'Employee workspace' : 'Workspace'}
                </p>
                <p className='mt-1 text-xs leading-5 text-[var(--text-muted)]'>
                    {role ? 'Your navigation is based on your account role.' : 'Navigation will appear when your account is ready.'}
                </p>
            </div>
        </aside>
    )
}

export default AsideNav
