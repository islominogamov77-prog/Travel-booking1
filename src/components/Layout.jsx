import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const location = useLocation();
  
  return (
    <div className="layout">
      <header className="header">
        <div className="container">
          <h1 className="logo">Travel Tour Admin</h1>
          <nav className="nav">
            <Link to="/admin" className={location.pathname === '/admin' ? 'active' : ''}>
              Dashboard
            </Link>
            <Link to="/admin/create" className={location.pathname === '/admin/create' ? 'active' : ''}>
              Create Destination
            </Link>
          </nav>
        </div>
      </header>
      <main className="main-content">
        <div className="container">
          {children}
        </div>
      </main>
      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 Travel-Tour Admin Panel</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;