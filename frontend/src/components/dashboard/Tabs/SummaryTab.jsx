import { BookOpen, Award, TrendingUp, Compass } from 'lucide-react';
import { motion } from 'framer-motion';

const SummaryTab = ({ data }) => {
  const cards = [
    {
      title: "Business Overview",
      icon: <BookOpen size={18} className="text-primary" />,
      content: data.summary || 'No overview provided.',
      span: "grid-span-1",
      bg: "var(--bg-card)",
      textColor: "var(--text-primary)",
      borderColor: "var(--border)"
    },
    {
      title: "Investment Thesis",
      icon: <Compass size={18} style={{ color: '#FFFFFF' }} />,
      content: data.investmentThesis || 'No investment thesis provided.',
      span: "grid-span-1",
      bg: "linear-gradient(135deg, var(--primary), #1d4ed8)",
      textColor: "#FFFFFF",
      borderColor: "transparent",
      shadow: "0 10px 20px rgba(37,99,235,0.15)"
    }
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Overview and Thesis Row */}
      <div className="grid grid-cols-2 gap-6">
        {cards.map((card, i) => (
          <div 
            key={i} 
            className="card"
            style={{ 
              background: card.bg, 
              color: card.textColor,
              borderColor: card.borderColor,
              boxShadow: card.shadow || 'var(--shadow-sm)',
              borderRadius: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}
          >
            <div className="flex items-center gap-2.5 pb-2" style={{ borderBottom: `1px solid ${card.borderColor === 'transparent' ? 'rgba(255,255,255,0.15)' : 'var(--border)'}` }}>
              {card.icon}
              <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{card.title}</h3>
            </div>
            <p style={{ 
              fontSize: '0.875rem', 
              lineHeight: 1.6, 
              whiteSpace: 'pre-wrap', 
              opacity: card.borderColor === 'transparent' ? 0.92 : 1 
            }}>
              {card.content}
            </p>
          </div>
        ))}
      </div>

      {/* Decision Factors and Growth Drivers Row */}
      <div className="grid grid-cols-2 gap-6">
        {/* Decision Factors */}
        <div className="card" style={{ borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="flex items-center gap-2.5 pb-2 border-b">
            <Award size={18} className="text-success" />
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>Key Decision Factors</h3>
          </div>
          <ul style={{ listStyleType: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {data.decisionFactors?.length > 0 ? (
              data.decisionFactors.map((factor, idx) => (
                <li key={idx} style={{ display: 'flex', gap: '10px', fontSize: '0.875rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                  <span style={{ 
                    color: 'var(--success)', 
                    fontWeight: 800, 
                    backgroundColor: 'var(--success-bg)', 
                    width: '20px', 
                    height: '20px', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    fontSize: '0.7rem',
                    flexShrink: 0
                  }}>{idx + 1}</span>
                  <span>{factor}</span>
                </li>
              ))
            ) : (
              <li style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>No decision factors provided.</li>
            )}
          </ul>
        </div>

        {/* Growth Drivers */}
        <div className="card" style={{ borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="flex items-center gap-2.5 pb-2 border-b">
            <TrendingUp size={18} className="text-primary" />
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>Future Growth Drivers</h3>
          </div>
          <ul style={{ listStyleType: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {data.growthDrivers?.length > 0 ? (
              data.growthDrivers.map((driver, idx) => (
                <li key={idx} style={{ display: 'flex', gap: '10px', fontSize: '0.875rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                  <span style={{ 
                    color: 'var(--primary)', 
                    fontWeight: 800, 
                    backgroundColor: 'var(--primary-light)', 
                    width: '20px', 
                    height: '20px', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    fontSize: '0.7rem',
                    flexShrink: 0
                  }}>{idx + 1}</span>
                  <span>{driver}</span>
                </li>
              ))
            ) : (
              <li style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>No growth drivers provided.</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SummaryTab;
