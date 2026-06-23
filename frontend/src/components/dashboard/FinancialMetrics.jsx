import { DollarSign, TrendingUp, BarChart2, PieChart } from 'lucide-react';

const MetricCard = ({ label, value, icon }) => (
  <div style={{ padding: '1rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
    <div className="flex items-center gap-2 text-muted mb-2 text-sm">
      {icon}
      <span>{label}</span>
    </div>
    <div className="text-xl font-bold">{value || 'N/A'}</div>
  </div>
);

const FinancialMetrics = ({ financials }) => {
  if (!financials) return null;

  return (
    <div className="card mb-8">
      <h2 className="text-xl font-bold mb-4 border-b pb-2" style={{ borderColor: 'var(--border-color)' }}>Financial Metrics</h2>
      <div className="grid grid-cols-4 gap-4">
        <MetricCard label="Revenue" value={financials.revenue} icon={<DollarSign size={16} />} />
        <MetricCard label="Profit" value={financials.profit} icon={<TrendingUp size={16} />} />
        <MetricCard label="Market Cap" value={financials.marketCap} icon={<BarChart2 size={16} />} />
        <MetricCard label="P/E Ratio" value={financials.peRatio} icon={<PieChart size={16} />} />
        <MetricCard label="ROE" value={financials.roe} icon={<TrendingUp size={16} />} />
        <MetricCard label="Debt" value={financials.debt} icon={<DollarSign size={16} />} />
        <MetricCard label="Revenue Growth" value={financials.revenueGrowth} icon={<TrendingUp size={16} />} />
      </div>
    </div>
  );
};

export default FinancialMetrics;
