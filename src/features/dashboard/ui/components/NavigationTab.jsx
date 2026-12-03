import React from 'react'
import { NavLink } from 'react-router'

const NavigationTab = ({ path, title, icon }) => {
    return <NavLink className={({ isActive }) => `flex gap-3  py-2 pl-3 ${isActive ? 'border-r-4 border-[var(--text-primary)] bg-[var(--bg-card)]' : ''} `} to={path} end='/'>
        {icon}
        {title}</NavLink>
}

export default NavigationTab