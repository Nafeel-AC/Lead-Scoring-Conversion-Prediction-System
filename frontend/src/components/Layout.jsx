import { NavLink, Outlet } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    Mail,
    BarChart2,
    Settings,
    Search,
    ChevronDown
} from 'lucide-react';

export default function Layout() {
    return (
        <div className="app-layout">
            {/* Sidebar */}
            <aside className="sidebar">
                {/* Logo */}
                <div className="sidebar-logo">
                    <div className="logo-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ width: 24, height: 24 }}>
                            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                        </svg>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="sidebar-nav">
                    <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} title="Dashboard">
                        <LayoutDashboard size={20} />
                        <span className="nav-text">Dashboard</span>
                    </NavLink>
                    <NavLink to="/leads" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} title="Leads">
                        <Users size={20} />
                        <span className="nav-text">Leads</span>
                    </NavLink>
                    <NavLink to="/emails" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} title="Emails">
                        <Mail size={20} />
                        <span className="nav-text">Emails</span>
                    </NavLink>
                    <NavLink to="/analytics" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} title="Analytics">
                        <BarChart2 size={20} />
                        <span className="nav-text">Analytics</span>
                    </NavLink>
                    <NavLink to="/settings" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} title="Settings">
                        <Settings size={20} />
                        <span className="nav-text">Settings</span>
                    </NavLink>
                </nav>
            </aside>

            {/* Main content */}
            <div className="main-content">
                {/* Header */}
                <header className="header">
                    {/* Search */}
                    <div className="search-bar">
                        <Search className="search-icon-pos" size={18} />
                        <input
                            type="text"
                            placeholder="Search here..."
                            className="search-input"
                        />
                    </div>

                    {/* Profile */}
                    <div className="profile-section">
                        <div className="profile-info">
                            <span className="profile-name">Uroos Fatima</span>
                            <span className="profile-email">uroos.design@gmail.com</span>
                        </div>
                        <div className="profile-pic">
                            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Profile" />
                        </div>
                        <ChevronDown size={16} color="var(--text-gray)" />
                    </div>
                </header>

                {/* Page content */}
                <main className="dashboard-frame">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
