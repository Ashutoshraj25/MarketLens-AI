import { CheckCircle2, AlertTriangle, TrendingUp, Landmark } from 'lucide-react';
import { motion } from 'framer-motion';

const DecisionSection = ({ decision, confidence, riskScore }) => {
  const isInvest = decision === 'INVEST';

  // Derive a dynamic Financial Strength Rating based on the Risk Score
  const getFinancialStrength = (score) => {
    if (score <= 25) return { grade: 'AAA', status: 'Excellent', color: 'var(--success)' };
    if (score <= 50) return { grade: 'A-', status: 'Strong', color: 'var(--success)' };
    if (score <= 70) return { grade: 'BBB', status: 'Adequate', color: 'var(--warning)' };
    return { grade: 'BB', status: 'High Leverage', color: 'var(--danger)' };
  };

  const strength = getFinancialStrength(riskScore);

  const kpis = [
    {
      title: "Recommendation",
      value: decision,
      icon: <CheckCircle2 size={18} style={{ color: isInvest ? 'var(--success)' : 'var(--danger)' }} />,
      desc: isInvest ? "Positive outlook justifies entry" : "Elevated risk profile warrants pass",
      accent: isInvest ? 'var(--success)' : 'var(--danger)',
      badge: true
    },
    {
      title: "Confidence Rating",
      value: `${confidence}%`,
      icon: <TrendingUp size={18} className="text-primary" />,
      desc: "LLM synthesis reliability factor",
      accent: 'var(--primary)',
      progress: confidence
    },
    {
      title: "Risk Quotient",
      value: `${riskScore}/100`,
      icon: <AlertTriangle size={18} style={{ color: riskScore > 65 ? 'var(--danger)' : riskScore > 35 ? 'var(--warning)' : 'var(--success)' }} />,
      desc: riskScore > 65 ? "Significant downside risk" : riskScore > 35 ? "Moderate market headwind" : "Subdued risk indicators",
      accent: riskScore > 65 ? 'var(--danger)' : riskScore > 35 ? 'var(--warning)' : 'var(--success)',
      progress: riskScore
    },
    {
      title: "Financial Strength",
      value: strength.grade,
      icon: <Landmark size={18} style={{ color: strength.color }} />,
      desc: `Capital status: ${strength.status}`,
      accent: strength.color,
      staticBar: true
    }
  ];

  return (
    <div className="grid grid-cols-4 gap-6 mb-8">
      {kpis.map((kpi, idx) => (
        <motion.div
          key={kpi.title}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: idx * 0.08 }}
          whileHover={{ y: -4, borderColor: 'rgba(37,99,235,0.18)' }}
          className="card flex flex-col justify-between"
          style={{ 
            borderRadius: '16px', 
            padding: '1.25rem 1.5rem',
            position: 'relative',
            overflow: 'hidden',
            borderLeft: `4px solid ${kpi.accent}`
          }}
        >
          <div>
            <div className="flex justify-between items-center mb-2">
              <span style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-secondary)' }}>
                {kpi.title}
              </span>
              {kpi.icon}
            </div>
            
            <div style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', margin: '4px 0' }}>
              {kpi.value}
            </div>
          </div>

          <div style={{ marginTop: '0.75rem' }}>
            {kpi.progress !== undefined && (
              <div style={{ width: '100%', height: '5px', backgroundColor: '#e2e8f0', borderRadius: '4px', marginBottom: '8px', overflow: 'hidden' }}>
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${kpi.progress}%` }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  style={{ height: '100%', backgroundColor: kpi.accent, borderRadius: '4px' }}
                />
              </div>
            )}

            {kpi.staticBar && (
              <div style={{ width: '100%', height: '5px', backgroundColor: '#e2e8f0', borderRadius: '4px', marginBottom: '8px', overflow: 'hidden', display: 'flex', gap: '3px' }}>
                <div style={{ flex: 1, height: '100%', backgroundColor: riskScore > 65 ? '#cbd5e1' : strength.color, borderRadius: '4px' }} />
                <div style={{ flex: 1, height: '100%', backgroundColor: riskScore > 35 ? (riskScore > 65 ? '#cbd5e1' : strength.color) : '#cbd5e1', borderRadius: '4px' }} />
                <div style={{ flex: 1, height: '100%', backgroundColor: riskScore > 35 ? '#cbd5e1' : strength.color, borderRadius: '4px' }} />
              </div>
            )}

            <div style={{ fontSize: '0.7rem', fontWeight: 500, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>{kpi.desc}</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default DecisionSection;
