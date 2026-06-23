import { AlertTriangle, ShieldCheck, XCircle, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const RiskTab = ({ risks, strengths }) => {
  return (
    <div className="grid grid-cols-2 gap-8">
      {/* Risks Card */}
      <motion.div 
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="card"
        style={{ 
          borderRadius: '18px', 
          borderTop: '5px solid var(--danger)',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          boxShadow: 'var(--shadow-md)'
        }}
      >
        <div className="flex items-center gap-2.5 pb-2 border-b">
          <div style={{ backgroundColor: 'var(--danger-bg)', padding: '6px', borderRadius: '8px' }}>
            <AlertTriangle className="text-danger" size={18} />
          </div>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>Risk Factors & Headwinds</h3>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {risks?.length > 0 ? (
            risks.map((risk, i) => (
              <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <XCircle size={15} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: '2px' }} />
                <p style={{ fontSize: '0.875rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>{risk}</p>
              </div>
            ))
          ) : (
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>No notable risk factors found.</p>
          )}
        </div>
      </motion.div>

      {/* Strengths Card */}
      <motion.div 
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        className="card"
        style={{ 
          borderRadius: '18px', 
          borderTop: '5px solid var(--success)',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          boxShadow: 'var(--shadow-md)'
        }}
      >
        <div className="flex items-center gap-2.5 pb-2 border-b">
          <div style={{ backgroundColor: 'var(--success-bg)', padding: '6px', borderRadius: '8px' }}>
            <ShieldCheck className="text-success" size={18} />
          </div>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>Competitive Moats & Strengths</h3>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {strengths?.length > 0 ? (
            strengths.map((strength, i) => (
              <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <CheckCircle2 size={15} style={{ color: 'var(--success)', flexShrink: 0, marginTop: '2px' }} />
                <p style={{ fontSize: '0.875rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>{strength}</p>
              </div>
            ))
          ) : (
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>No specific competitive strengths found.</p>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default RiskTab;
