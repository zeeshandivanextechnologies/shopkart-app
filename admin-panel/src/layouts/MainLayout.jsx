import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import './MainLayout.css';

export const MainLayout = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleToggleSidebar = () => {
    if (window.innerWidth < 992) {
      setIsMobileOpen(!isMobileOpen);
    } else {
      setIsCollapsed(!isCollapsed);
    }
  };

  return (
    <div className="admin-dashboard-wrapper">
      <Sidebar
        isCollapsed={isCollapsed}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
      />

      <div
        className={`admin-main-wrapper flex-grow-1 ${
          isCollapsed ? 'sidebar-collapsed' : ''
        }`}
      >
        <Header onToggleSidebar={handleToggleSidebar} />

        <main className="admin-content">
          <div className="container-fluid p-0">{children}</div>
        </main>

        <footer className="admin-footer">
          © 2026 <strong>ShopKart Multi-Vendor Super Admin Core</strong> • Complete Platform Authority
        </footer>
      </div>
    </div>
  );
};

export default MainLayout;
