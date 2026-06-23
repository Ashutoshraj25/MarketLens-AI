import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { Landmark, TrendingUp, ShieldAlert, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Charts = ({ confidence, riskScore }) => {
  // Static revenue history
  const trendData = [
    { year: '2023 FY', Revenue: 82.4, Profit: 24.1 },
    { year: '2024 FY', Revenue: 94.6, Profit: 28.5 },
    { year: '2025 FY', Revenue: 108.2, Profit: 34.0 },
    { year: '2026 Proj', Revenue: 122.5, Profit: 41.2 }
  ];

  // Radar metrics comparing risk indicators
  const radarData = [
    { subject: 'Market Moat', A: 85, fullMark: 100 },
    { subject: 'Financial Health', A: Math.max(10, 100 - riskScore), fullMark: 100 },
    { subject: 'LLM Confidence', A: confidence, fullMark: 100 },
    { subject: 'Macro Risk', A: riskScore, fullMark: 100 },
    { subject: 'Industry Growth', A: Math.min(100, confidence + 10), fullMark: 100 }
  ];

  // Semi-Circle Dial Data for Confidence Gauge
  const confidenceData = [
    { value: confidence },
    { value: 100 - confidence }
  ];

  // Semi-Circle Dial Data for Financial Health Gauge (Derived from 100 - riskScore)
  const healthScore = Math.max(0, 100 - riskScore);
  const healthData = [
    { value: healthScore },
    { value: 100 - healthScore }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Top 2 charts: Revenue & Risk Vectors */}
      <div className="grid grid-cols-2 gap-6">
        
        {/* Revenue Trend Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
          style={{ height: '380px', display: 'flex', flexDirection: 'column', borderRadius: '16px' }}
        >
          <div className="flex items-center gap-2.5 mb-6 pb-2 border-b">
            <TrendingUp size={16} className="text-primary" />
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>Revenue & Profit Trend ($B)</h3>
          </div>
          <div style={{ flex: 1, width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="year" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255,255,255,0.95)', 
                    border: '1px solid var(--border)', 
                    borderRadius: '12px',
                    boxShadow: 'var(--shadow-md)',
                    fontSize: '12px'
                  }} 
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="Revenue" fill="var(--primary)" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar dataKey="Profit" fill="var(--success)" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Risk Distribution Radar Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
          style={{ height: '380px', display: 'flex', flexDirection: 'column', borderRadius: '16px' }}
        >
          <div className="flex items-center gap-2.5 mb-6 pb-2 border-b">
            <ShieldAlert size={16} className="text-danger" />
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>Risk Distribution Vectors</h3>
          </div>
          <div style={{ flex: 1, width: '100%', display: 'flex', justifyContent: 'center' }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 10, fontWeight: 500 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Portfolio Vector" dataKey="A" stroke="var(--danger)" fill="var(--danger)" fillOpacity={0.15} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255,255,255,0.95)', 
                    border: '1px solid var(--border)', 
                    borderRadius: '12px',
                    boxShadow: 'var(--shadow-md)',
                    fontSize: '11px'
                  }} 
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Bottom Gauges Row */}
      <div className="grid grid-cols-2 gap-6">
        
        {/* Confidence Gauge */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
          style={{ height: '280px', display: 'flex', flexDirection: 'column', borderRadius: '16px', position: 'relative' }}
        >
          <div className="flex items-center gap-2.5 mb-2 pb-2 border-b">
            <Sparkles size={16} className="text-primary" />
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>Confidence Gauge</h3>
          </div>
          
          <div style={{ flex: 1, position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <ResponsiveContainer width="100%" height={150}>
              <PieChart>
                <Pie
                  data={confidenceData}
                  cx="50%"
                  cy="100%"
                  startAngle={180}
                  endAngle={0}
                  innerRadius={60}
                  outerRadius={80}
                  dataKey="value"
                  stroke="none"
                >
                  <Cell fill="var(--primary)" />
                  <Cell fill="#e2e8f0" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            
            {/* Centered dial value */}
            <div style={{ position: 'absolute', bottom: '15px', textAlign: 'center' }}>
              <span style={{ fontSize: '1.875rem', fontWeight: 800, color: 'var(--text-primary)' }}>{confidence}%</span>
              <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase' }}>AI Confidence</span>
            </div>
          </div>
        </motion.div>

        {/* Financial Health Score Gauge */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
          style={{ height: '280px', display: 'flex', flexDirection: 'column', borderRadius: '16px', position: 'relative' }}
        >
          <div className="flex items-center gap-2.5 mb-2 pb-2 border-b">
            <Landmark size={16} className="text-success" />
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>Financial Health Score</h3>
          </div>

          <div style={{ flex: 1, position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <ResponsiveContainer width="100%" height={150}>
              <PieChart>
                <Pie
                  data={healthData}
                  cx="50%"
                  cy="100%"
                  startAngle={180}
                  endAngle={0}
                  innerRadius={60}
                  outerRadius={80}
                  dataKey="value"
                  stroke="none"
                >
                  <Cell fill="var(--success)" />
                  <Cell fill="#e2e8f0" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            {/* Centered dial value */}
            <div style={{ position: 'absolute', bottom: '15px', textAlign: 'center' }}>
              <span style={{ fontSize: '1.875rem', fontWeight: 800, color: 'var(--text-primary)' }}>{healthScore}/100</span>
              <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase' }}>Health Rating</span>
            </div>
          </div>
        </motion.div>

      </div>

    </div>
  );
};

export default Charts;
