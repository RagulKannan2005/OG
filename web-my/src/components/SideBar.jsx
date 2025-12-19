import React, { useState } from 'react'
import '../Css/SideBar.css'

const SideBar = () => {
  const [collapsed, setCollapsed] = useState(false)
  const [active, setActive] = useState('Home')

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
        {['Home', 'Orders', 'Messages', 'Settings'].map(item => (
          <div
            key={item}
            className={`nav-item ${active === item ? 'active' : ''}`}
            onClick={() => setActive(item)}
          >
            <span className="icon">
              {item === 'Home' && '🏠'}
              {item === 'Orders' && '📦'}
              {item === 'Messages' && '💬'}
              {item === 'Settings' && '⚙️'}
            </span>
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
