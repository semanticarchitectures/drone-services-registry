import { useState } from 'react';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header glass-panel">
        <div className="header-content">
          <div className="logo">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-crosshair">
              <circle cx="12" cy="12" r="10"/>
              <line x1="22" x2="18" y1="12" y2="12"/>
              <line x1="6" x2="2" y1="12" y2="12"/>
              <line x1="12" x2="12" y1="6" y2="2"/>
              <line x1="12" x2="12" y1="22" y2="18"/>
            </svg>
            <h1>AeroBrok<span>er</span></h1>
          </div>
          <nav>
            <a href="#" className="nav-link active">Directory</a>
            <a href="#" className="nav-link">Bookings</a>
            <a href="#" className="nav-link">Analytics</a>
          </nav>
          <div className="user-profile">
            <div className="avatar">BK</div>
          </div>
        </div>
      </header>

      <main className="layout-container">
        <Dashboard />
      </main>
    </div>
  );
}

export default App;
