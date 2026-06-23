import { Link } from 'react-router-dom';
import { Activity } from 'lucide-react';

const Navbar = () => {
  return (
    <nav style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-color)', padding: '1rem 0', position: 'sticky', top: 0, zIndex: 50 }}>
      <div className="container flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-primary">
          <Activity size={24} />
          <span>AI Invest</span>
        </Link>
        <div className="flex gap-6 font-semibold text-sm">
          <Link to="/" style={{ color: 'var(--text-main)' }}>New Analysis</Link>
          <Link to="/history" style={{ color: 'var(--text-muted)' }}>History</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
