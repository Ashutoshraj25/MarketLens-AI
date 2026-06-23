import { DollarSign, Landmark, BarChart3, Percent, ChevronRight, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const MetricCard = ({ label, value, icon, index }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.3, delay: index * 0.05 }}
    className="card card-hover" 
    style={{ 
      borderColor: 'var(--border)', 
      borderRadius: '16px',
      padding: '1.25rem 1.5rem',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      height: '130px'
    }}
  >
    <div className="flex justify-between items-start">
      <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>
        {label}
      </span>
      <div style={{
        backgroundColor: 'var(--primary-light)',
        padding: '6px',
        borderRadius: '8px',
        color: 'var(--primary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {icon}
      </div>
    </div>
    <div>
      <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {value || 'N/A'}
      </div>
    </div>
  </motion.div>
);

const FinancialTab = ({ financials }) => {
  if (!financials) return <div className="p-8 text-center text-muted">No financial metrics available.</div>;

  const metrics = [
    { label: "Revenue", value: financials.revenue, icon: <DollarSign size={16} /> },
    { label: "Net Income / Profit", value: financials.profit, icon: <Activity size={16} /> },
    { label: "Market Capitalization", value: financials.marketCap, icon: <Landmark size={16} /> },
    { label: "Price-to-Earnings (P/E)", value: financials.peRatio, icon: <BarChart3 size={16} /> },
    { label: "Return on Equity (ROE)", value: financials.roe, icon: <Percent size={16} /> },
    { label: "Debt Status", value: financials.debt, icon: <ChevronRight size={16} /> },
    { label: "Revenue Growth YoY", value: financials.revenueGrowth, icon: <Percent size={16} /> }
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-3 gap-6">
        {metrics.map((m, idx) => (
          <MetricCard 
            key={m.label} 
            label={m.label} 
            value={m.value} 
            icon={m.icon} 
            index={idx}
          />
        ))}
      </div>
    </div>
  );
};

export default FinancialTab;
