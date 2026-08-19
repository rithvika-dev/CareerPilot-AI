import React, { useState } from 'react';
import { 
  Compass, 
  TrendingUp, 
  Map, 
  Code, 
  UserCheck, 
  Menu, 
  X, 
  LayoutDashboard,
  LogOut,
  GraduationCap
} from 'lucide-react';

export default function DashboardLayout({ 
  activeTab, 
  setActiveTab, 
  children,
  onLogout
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { id: 'overview', label: 'Dashboard Home', icon: LayoutDashboard },
    { id: 'advisor', label: 'Career Advisor', icon: Compass },
    { id: 'skillgap', label: 'Skill Gap Analyzer', icon: TrendingUp },
    { id: 'roadmap', label: 'Learning Roadmap', icon: Map },
    { id: 'projects', label: 'Project Generator', icon: Code },
    { id: 'coach', label: 'Interview Coach', icon: UserCheck }
  ];

  const getHeaderTitle = () => {
    const activeItem = menuItems.find(item => item.id === activeTab);
    return activeItem ? activeItem.label : 'Dashboard';
  };

  const handleNavClick = (tabId) => {
    setActiveTab(tabId);
    setSidebarOpen(false); // Close sidebar on mobile select
  };

  return (
    <div className="app-container">
      {/* Sidebar Drawer */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="logo-icon">🚀</div>
          <span className="logo-text">CareerPilot</span>
        </div>
        
        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', font: 'inherit' }}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button 
            onClick={onLogout} 
            className="nav-item" 
            style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', font: 'inherit', color: 'hsl(0, 84%, 60%)' }}
          >
            <LogOut size={20} />
            <span>Back to Landing</span>
          </button>
          <div style={{ marginTop: '16px' }}>v1.0.0 (Beta)</div>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            backdropFilter: 'blur(4px)',
            zIndex: 95
          }}
        />
      )}

      {/* Main Content Pane */}
      <div className="main-content">
        <header className="top-header">
          <div className="header-title-container">
            <button 
              className="menu-toggle-btn"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <h2 className="header-title">{getHeaderTitle()}</h2>
          </div>

          <div className="user-profile">
            <div className="avatar">SD</div>
            <span className="user-name">Student Developer</span>
          </div>
        </header>

        <main className="viewport-body">
          {children}
        </main>
      </div>
    </div>
  );
}
