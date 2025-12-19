import React, { useState } from 'react'
import '../Css/SideBar.css'

const SideBar = () => {
    const [collapsed, setCollapsed] = useState(false)
    const [active, setActive] = useState('Home')
    const icons = {
        Home: '🏠',
        Employees: '👥',
        Attendance: '🕒',
        Payroll: '💰',
        Reports: '📄',
        Analytics: '📊',
        Settings: '⚙️'
    }


    return (
        <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>

            <div className="sidebar-top">
                {!collapsed && <span className="logo">Dashboard</span>}
                <button
                    className="menu-btn"
                    onClick={() => setCollapsed(!collapsed)}
                >
                    ☰
                </button>
            </div>

            <nav className="sidebar-nav">
                {['Home', 'Employees', 'Attendance', 'Payroll', 'Reports', 'Analytics', 'Settings']
                    .map(item => (
                        <div
                            key={item}
                            className={`nav-item ${active === item ? 'active' : ''}`}
                            onClick={() => setActive(item)}
                        >
                            <span className="icon">{icons[item]}</span>
                            {!collapsed && <span>{item}</span>}
                        </div>
                    ))}

            </nav>

            <div className="sidebar-footer">
                <span className="avatar">👤</span>
                {!collapsed && <span className="username">Leroy Jenkins</span>}
            </div>

        </aside>
    )
}

export default SideBar
