import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Activity, PlusCircle, LayoutDashboard, History, 
  TrendingUp, ShieldAlert, Settings, Eye, BarChart2 
} from 'lucide-react';
import { getResearchHistory } from '../../services/api';

const Sidebar = () => {
  const location = useLocation();
  const [recentHistory, setRecentHistory] = useState([]);

  useEffect(() => {
    const fetchRecent = async () => {
      try {
        const result = await getResearchHistory();
        if (result.success && Array.isArray(result.data)) {
          setRecentHistory(result.data.slice(0, 3));
        }
      } catch (err) {
        console.error("Failed to load sidebar history:", err);
      }
    };
    fetchRecent();
  }, [location]);

  const mainNavItems = [
    { name: 'New Research', path: '/', icon: <PlusCircle size={18} /> },
    { name: 'Research History', path: '/history', icon: <History size={18} /> },
  ];

  const workspaceItems = [
  { name: 'Watchlist', path: '/watchlist', icon: <Eye size={18} /> },
  { name: 'Compare', path: '/compare', icon: <BarChart2 size={18} /> },
  { name: 'Settings', path: '/settings', icon: <Settings size={18} /> },
];

  return (
    <aside style={{
      width: '280px',
      backgroundColor: 'var(--sidebar-bg)',
      color: 'var(--sidebar-text)',
      display: 'flex',
      flexDirection: 'column',
      borderRight: '1px solid var(--sidebar-border)',
      height: '100vh',
      flexShrink: 0,
      fontFamily: 'Inter, sans-serif'
    }}>
      {/* Brand Logo Section */}
      <div className="flex items-center gap-3 p-6" style={{ borderBottom: '1px solid var(--sidebar-border)' }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--primary), #3b82f6)',
          padding: '8px',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
        }}>
          <Activity size={20} color="white" />
        </div>
        <div style={{ minWidth: 0 }}>
          <span style={{ fontSize: '1.05rem', fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.02em', display: 'block' }}>MarketLens AI</span>
          <span style={{ 
            display: 'block', 
            fontSize: '0.525rem', 
            fontWeight: 700, 
            color: 'var(--text-muted)', 
            textTransform: 'uppercase', 
            letterSpacing: '0.05em', 
            marginTop: '2px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
          }}>
            Institutional Intelligence
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1" style={{ padding: '1.5rem 1rem', overflowY: 'auto' }}>
        <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#4b5563', marginBottom: '0.75rem', paddingLeft: '0.5rem' }}>
          Platform
        </div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {mainNavItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path === '/' && location.pathname.startsWith('/dashboard'));
            return (
              <Link 
                key={item.name} 
                to={item.path}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  backgroundColor: isActive ? 'var(--primary)' : 'transparent',
                  color: isActive ? 'var(--sidebar-text-active)' : 'var(--sidebar-text)',
                  fontWeight: isActive ? '600' : '500',
                  fontSize: '0.875rem',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.04)';
                    e.currentTarget.style.color = '#FFFFFF';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = 'var(--sidebar-text)';
                  }
                }}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Workspace */}
<div
  style={{
    fontSize: "0.7rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    color: "#4b5563",
    marginTop: "2rem",
    marginBottom: "0.75rem",
    paddingLeft: "0.5rem",
  }}
>
  Workspace
</div>

<div
  style={{
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
  }}
>
  {workspaceItems.map((item) => {
    const isActive = location.pathname === item.path;

    return (
      <Link
        key={item.name}
        to={item.path}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          padding: "10px 14px",
          borderRadius: "10px",
          backgroundColor: isActive
            ? "var(--primary)"
            : "transparent",
          color: isActive
            ? "#ffffff"
            : "var(--sidebar-text)",
          fontWeight: isActive ? "600" : "500",
          fontSize: "0.875rem",
          transition: "all 0.25s ease",
          textDecoration: "none",
        }}
        onMouseEnter={(e) => {
          if (!isActive) {
            e.currentTarget.style.backgroundColor =
              "rgba(255,255,255,0.04)";
            e.currentTarget.style.transform =
              "translateX(6px)";
          }
        }}
        onMouseLeave={(e) => {
          if (!isActive) {
            e.currentTarget.style.backgroundColor =
              "transparent";
            e.currentTarget.style.transform =
              "translateX(0)";
          }
        }}
      >
        {item.icon}
        <span>{item.name}</span>
      </Link>
    );
  })}
</div>

        {/* Dynamic Recent Activity Section */}
        {recentHistory.length > 0 && (
          <div style={{ marginTop: '2.5rem' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#4b5563', marginBottom: '0.75rem', paddingLeft: '0.5rem' }}>
              Recent Reports
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {recentHistory.map((report) => {
                const isInvest = report.decision === 'INVEST';
                return (
                  <Link 
                    key={report._id}
                    to={`/dashboard/${report._id}`}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px',
                      padding: '10px',
                      borderRadius: '8px',
                      border: '1px solid #1e293b',
                      backgroundColor: 'rgba(255, 255, 255, 0.01)',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.04)';
                      e.currentTarget.style.borderColor = '#334155';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.01)';
                      e.currentTarget.style.borderColor = '#1e293b';
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#f3f4f6', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '140px' }}>
                        {report.company}
                      </span>
                      <span style={{
                        fontSize: '0.6rem',
                        fontWeight: 800,
                        padding: '1px 5px',
                        borderRadius: '3px',
                        backgroundColor: isInvest ? 'rgba(22, 163, 74, 0.15)' : 'rgba(220, 38, 38, 0.15)',
                        color: isInvest ? '#4ade80' : '#f87171'
                      }}>
                        {report.decision}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: '#6b7280' }}>
                      <span>Confidence: {report.confidence}%</span>
                      <span>Score: {report.riskScore}/100</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Footer copyright */}
      <div className="p-4" style={{ borderTop: '1px solid var(--sidebar-border)', fontSize: '0.65rem', color: '#4b5563', textAlign: 'center', lineHeight: 1.4 }}>
        Powered by Groq AI • Tavily Search • MongoDB
      </div>
    </aside>
  );
};

export default Sidebar;
