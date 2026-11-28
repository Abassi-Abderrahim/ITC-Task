import React, { useState, useEffect } from 'react';
import './Sidebar.css';

function Sidebar() {
    const[activePage, setactivePage] = useState('Dashboard');
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
    useEffect(() => {
        if (theme === 'dark') {
            document.body.classList.add('dark');
        } else {
            document.body.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);
    
    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

  return (
    <div className="sidebar">
      <h1>TaskFlow</h1>
        <ul>
        <li
            className={activePage === 'Dashboard' ? 'active' : ''}
            onClick={() => setactivePage('Dashboard')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
            </svg>
            <span>Dashboard</span>
        </li>

        <li
            className={activePage === 'My Tasks' ? 'active' : ''}
            onClick={() => setactivePage('My Tasks')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-8.29 13.29L6.7 12.29l1.41-1.41 2.59 2.59 5.18-5.18 1.41 1.41-6.58 6.59z" />
            </svg>
            <span>My Tasks</span>
        </li>

        <li
            className={activePage === 'Analytics' ? 'active' : ''}
            onClick={() => setactivePage('Analytics')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M5 12h3v8H5v-8zm5.5-7h3v15h-3V5zM16 9h3v11h-3V9z" />
            </svg>
            <span>Analytics</span>
        </li>

        <li
            className={activePage === 'Settings' ? 'active' : ''}
            onClick={() => setactivePage('Settings')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.14 12.94c.04-.31.06-.63.06-.94 0-.31-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z" />
            </svg>
            <span>Settings</span>
        </li>
        </ul>
        <button className="theme-btn" onClick={toggleTheme}>
        <div className="theme-label">
            {theme === 'dark' ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#cbd5e1">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
            ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" fill="#f59e0b" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
            )}
            <span>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
        </div>

        <div className={`toggle-switch ${theme === 'dark' ? 'active' : ''}`}>
            <div className="toggle-circle"></div>
        </div>
        </button>
    </div>
  );
}

export default Sidebar;