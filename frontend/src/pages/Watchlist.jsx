import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ArrowRight, Trash2, ShieldAlert, Award, Loader2 } from 'lucide-react';
import { getResearchHistory } from '../services/api';

const Watchlist = () => {
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWatchlist = async () => {
      try {
        const result = await getResearchHistory();
        if (result.success && Array.isArray(result.data)) {
          // Mock watchlist using a subset of history for demonstration
          setWatchlist(result.data.slice(0, 3));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchWatchlist();
  }, []);

  const handleRemove = (id) => {
    setWatchlist(prev => prev.filter(item => item._id !== id));
  };

  const handleSort = () => {
    setWatchlist(prev => [...prev].sort((a, b) => b.confidence - a.confidence));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full" style={{ minHeight: '60vh' }}>
        <Loader2 className="animate-spin text-primary" size={36} />
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-[1200px] mx-auto w-full h-full"
    >
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-extrabold mb-1" style={{ letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>Watchlist</h1>
          <p className="text-secondary text-sm">Monitor key target assets and quick analyze equity indicators.</p>
        </div>
        <button className="btn btn-outline" onClick={handleSort}>Sort by Confidence</button>
      </div>

      {watchlist.length === 0 ? (
        <div className="card text-center p-12" style={{ borderRadius: '16px' }}>
          <Star size={36} className="text-muted mb-4" />
          <h3 className="font-bold text-lg mb-2">Watchlist Empty</h3>
          <p className="text-secondary text-sm max-w-sm mx-auto">Add assets to your watchlist from the research history or individual reports.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {watchlist.map((item, idx) => {
            const isInvest = item.decision === 'INVEST';
            return (
              <motion.div 
                key={item._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="card flex items-center justify-between card-hover"
                style={{ padding: '1.25rem 1.5rem', borderRadius: '14px' }}
              >
                <div className="flex items-center gap-4">
                  <div style={{
                    backgroundColor: 'var(--primary-light)',
                    color: 'var(--primary)',
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700
                  }}>
                    {item.company.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>{item.company}</h3>
                    <div style={{ display: 'flex', gap: '8px', fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                      <span>Sector: {item.industry || 'Tech'}</span>
                      <span>•</span>
                      <span>Ticker: {item.exchange || 'NASDAQ'}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <Award size={14} className="text-primary" />
                    <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{item.confidence}% Confidence</span>
                  </div>

                  <span className={`badge ${isInvest ? 'badge-success' : 'badge-danger'}`}>
                    {item.decision}
                  </span>

                  <div className="flex items-center gap-2">
                    <Link to={`/dashboard/${item._id}`} className="btn btn-outline" style={{ padding: '8px', borderRadius: '8px' }}>
                      <ArrowRight size={14} />
                    </Link>
                    <button className="btn btn-outline" onClick={() => handleRemove(item._id)} style={{ padding: '8px', borderRadius: '8px', color: 'var(--danger-text)' }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
};

export default Watchlist;
