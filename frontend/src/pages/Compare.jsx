import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getResearchHistory } from '../services/api';
import { ArrowLeftRight, Landmark, ShieldAlert, Award, TrendingUp, Check, X } from 'lucide-react';

const Compare = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [comp1, setComp1] = useState(null);
  const [comp2, setComp2] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const result = await getResearchHistory();
        if (result.success && Array.isArray(result.data)) {
          setHistory(result.data);
          if (result.data.length >= 2) {
            setComp1(result.data[0]);
            setComp2(result.data[1]);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-[1200px] mx-auto w-full h-full"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold mb-1" style={{ letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>Compare Companies</h1>
        <p className="text-secondary text-sm">Select and evaluate side-by-side financial models and AI recommendations.</p>
      </div>

      {history.length < 2 ? (
        <div className="card text-center p-8">
          <ArrowLeftRight size={36} className="text-muted mb-3" />
          <p className="text-secondary text-sm">Need at least 2 historical analyses to perform side-by-side comparison.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Selectors Bar */}
          <div className="card grid grid-cols-2 gap-6" style={{ padding: '1rem 1.5rem', borderRadius: '12px' }}>
            <div className="flex flex-col gap-1">
              <label style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Compare Asset 1</label>
              <select 
                style={{ width: '100%', padding: '8px', border: '1px solid var(--border)', borderRadius: '6px' }}
                value={comp1?._id || ''}
                onChange={(e) => setComp1(history.find(h => h._id === e.target.value))}
              >
                {history.map(h => (
                  <option key={h._id} value={h._id}>{h.company}</option>
                ))}
              </select>
            </div>
            
            <div className="flex flex-col gap-1">
              <label style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Compare Asset 2</label>
              <select 
                style={{ width: '100%', padding: '8px', border: '1px solid var(--border)', borderRadius: '6px' }}
                value={comp2?._id || ''}
                onChange={(e) => setComp2(history.find(h => h._id === e.target.value))}
              >
                {history.map(h => (
                  <option key={h._id} value={h._id}>{h.company}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Comparison Matrices */}
          {comp1 && comp2 && (
            <div className="grid grid-cols-2 gap-8">
              {/* Asset 1 Card */}
              <div className="card flex flex-col gap-6" style={{ borderRadius: '18px' }}>
                <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                  <span className="badge badge-primary" style={{ marginBottom: '8px' }}>{comp1.exchange || 'NASDAQ'}</span>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>{comp1.company}</h2>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{comp1.industry || 'Technology Sector'}</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div className="flex justify-between items-center pb-2 border-b">
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>AI Recommendation</span>
                    <span className={`badge ${comp1.decision === 'INVEST' ? 'badge-success' : 'badge-danger'}`}>{comp1.decision}</span>
                  </div>
                  
                  <div className="flex justify-between items-center pb-2 border-b">
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Confidence Index</span>
                    <span style={{ fontSize: '1rem', fontWeight: 700 }}>{comp1.confidence}%</span>
                  </div>

                  <div className="flex justify-between items-center pb-2 border-b">
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Risk Score</span>
                    <span style={{ fontSize: '1rem', fontWeight: 700, color: comp1.riskScore > 50 ? 'var(--danger-text)' : 'var(--success-text)' }}>{comp1.riskScore}/100</span>
                  </div>

                  <div className="flex justify-between items-center pb-2 border-b">
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Market Cap</span>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{comp1.financials?.marketCap || 'N/A'}</span>
                  </div>

                  <div className="flex justify-between items-center pb-2 border-b">
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Revenue Index</span>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{comp1.financials?.revenue || 'N/A'}</span>
                  </div>

                  <div className="flex justify-between items-center pb-2 border-b">
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>P/E Ratio</span>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{comp1.financials?.peRatio || 'N/A'}</span>
                  </div>
                </div>
              </div>

              {/* Asset 2 Card */}
              <div className="card flex flex-col gap-6" style={{ borderRadius: '18px' }}>
                <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                  <span className="badge badge-primary" style={{ marginBottom: '8px' }}>{comp2.exchange || 'NASDAQ'}</span>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>{comp2.company}</h2>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{comp2.industry || 'Technology Sector'}</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div className="flex justify-between items-center pb-2 border-b">
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>AI Recommendation</span>
                    <span className={`badge ${comp2.decision === 'INVEST' ? 'badge-success' : 'badge-danger'}`}>{comp2.decision}</span>
                  </div>

                  <div className="flex justify-between items-center pb-2 border-b">
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Confidence Index</span>
                    <span style={{ fontSize: '1rem', fontWeight: 700 }}>{comp2.confidence}%</span>
                  </div>

                  <div className="flex justify-between items-center pb-2 border-b">
                    <span style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>Risk Score</span>
                    <span style={{ fontSize: '1rem', fontWeight: 700, color: comp2.riskScore > 50 ? 'var(--danger-text)' : 'var(--success-text)' }}>{comp2.riskScore}/100</span>
                  </div>

                  <div className="flex justify-between items-center pb-2 border-b">
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Market Cap</span>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{comp2.financials?.marketCap || 'N/A'}</span>
                  </div>

                  <div className="flex justify-between items-center pb-2 border-b">
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Revenue Index</span>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{comp2.financials?.revenue || 'N/A'}</span>
                  </div>

                  <div className="flex justify-between items-center pb-2 border-b">
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>P/E Ratio</span>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{comp2.financials?.peRatio || 'N/A'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
};

export default Compare;
