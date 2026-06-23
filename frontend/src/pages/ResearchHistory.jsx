import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Loader2, ArrowRight, Search, Building2, Calendar } from 'lucide-react';
import { getResearchHistory } from '../services/api';

const ResearchHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const result = await getResearchHistory();
        if (result.success) {
          setHistory(result.data);
        } else {
          setError('Failed to load history.');
        }
      } catch (err) {
        setError('An error occurred while fetching history. Is the backend running?');
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const filteredHistory = history.filter(item => 
    item.company.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (item.exchange && item.exchange.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full" style={{ minHeight: '80vh' }}>
        <Loader2 className="animate-spin text-primary" size={40} />
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3 } }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-[1200px] mx-auto w-full h-full flex flex-col"
    >
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-extrabold mb-1" style={{ letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>Research Dossiers</h1>
          <p className="text-secondary text-sm">Review and compare your past institutional analysis reports.</p>
        </div>
        <Link to="/" className="btn btn-primary">New Analysis</Link>
      </div>

      {error ? (
        <div className="card text-danger font-semibold bg-danger-bg" style={{ borderColor: 'var(--danger)', borderRadius: '12px' }}>
          {error}
        </div>
      ) : history.length === 0 ? (
        <div className="card flex flex-col items-center justify-center flex-1 text-center p-12" style={{ borderRadius: '20px' }}>
          <div style={{ backgroundColor: 'var(--primary-light)', p: '1.25rem', borderRadius: '50%', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '80px', height: '80px', color: 'var(--primary)' }}>
            <Search size={36} />
          </div>
          <h2 className="text-xl font-bold mb-2">No Research Dossiers Found</h2>
          <p className="text-secondary text-sm max-w-sm">You haven't run any investment analyses yet. Enter a company name on the homepage to start generating.</p>
        </div>
      ) : (
        <>
          <div className="mb-6 relative" style={{ display: 'flex', alignItems: 'center' }}>
            <Search className="text-muted" size={18} style={{ position: 'absolute', left: '14px' }} />
            <input 
              type="text" 
              className="input" 
              placeholder="Search by company name, ticker or exchange..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '2.5rem' }}
            />
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-4 overflow-y-auto pr-2 pb-8"
          >
            {filteredHistory.map((item) => {
              const isInvest = item.decision === 'INVEST';
              return (
                <motion.div 
                  key={item._id} 
                  variants={itemVariants}
                  whileHover={{ y: -2, boxShadow: 'var(--shadow-md)', borderColor: 'rgba(37,99,235,0.15)' }}
                  className="card flex items-center justify-between transition-all"
                  style={{ padding: '1.25rem 1.5rem', borderRadius: '14px' }}
                >
                  <div className="flex items-center gap-4">
                    <div style={{
                      background: 'linear-gradient(135deg, var(--primary), #3b82f6)',
                      color: 'white',
                      width: '46px',
                      height: '46px',
                      borderRadius: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Building2 size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
                        {item.company}
                        {item.exchange && item.exchange !== 'N/A' && (
                          <span className="badge badge-primary" style={{ fontSize: '0.65rem' }}>
                            {item.exchange}
                          </span>
                        )}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-secondary font-medium mt-1">
                        <Calendar size={12} className="text-muted" />
                        <span>{new Date(item.createdAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-8">
                    <div className="flex flex-col items-end">
                      <span style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '4px' }}>Decision</span>
                      <span className={`badge ${isInvest ? 'badge-success' : 'badge-danger'}`}>
                        {item.decision}
                      </span>
                    </div>
                    <div className="flex flex-col items-end w-20">
                      <span style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '4px' }}>Confidence</span>
                      <span className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>{item.confidence}%</span>
                    </div>
                    <Link 
                      to={`/dashboard/${item._id}`} 
                      className="btn btn-outline"
                      style={{ padding: '8px', borderRadius: '8px' }}
                    >
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
            {filteredHistory.length === 0 && (
              <div className="text-center p-8 text-secondary font-medium">
                No analyses match your search criteria.
              </div>
            )}
          </motion.div>
        </>
      )}
    </motion.div>
  );
};

export default ResearchHistory;
