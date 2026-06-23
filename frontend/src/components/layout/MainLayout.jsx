import Sidebar from './Sidebar';
import { Bell, Settings } from 'lucide-react';

const MainLayout = ({ children }) => {
  return (
    <div className="app-container">
      <Sidebar />
      
      <div className="flex-1 flex flex-col h-full" style={{ overflow: 'hidden' }}>
        {/* Top Header Profile Section */}
        <header style={{
          height: '60px',
          borderBottom: '1px solid var(--border)',
          backgroundColor: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          padding: '0 2rem',
          gap: '1.25rem',
          flexShrink: 0
        }}>
          {/* Notifications */}
          <button style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '6px',
            borderRadius: '50%',
            transition: 'background-color 0.2s',
            position: 'relative'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f1f5f9'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <Bell size={18} />
            <span style={{
              position: 'absolute',
              top: '4px',
              right: '4px',
              width: '6px',
              height: '6px',
              backgroundColor: 'var(--danger)',
              borderRadius: '50%'
            }} />
          </button>

          {/* Settings */}
          <button style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '6px',
            borderRadius: '50%',
            transition: 'background-color 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f1f5f9'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <Settings size={18} />
          </button>

          <span style={{ color: 'var(--border)', height: '18px', width: '1px' }}></span>

          {/* User Profile Avatar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: 'var(--primary)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '0.8rem'
            }}>
              JD
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>John Doe</span>
              <span style={{ fontSize: '0.6rem', color: 'var(--text-secondary)' }}>Institutional User</span>
            </div>
          </div>
        </header>

        {/* Main page content wrapper */}
        <main className="main-content" style={{ height: 'calc(100vh - 60px)', overflowY: 'auto' }}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
