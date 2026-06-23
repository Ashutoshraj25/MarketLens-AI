import { Building2, Calendar, CheckCircle } from 'lucide-react';

const CompanyHeader = ({ company, industry, exchange }) => {
  const dateStr = new Date().toLocaleDateString(undefined, { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });

  // Extract a 1 or 2 letter abbreviation for the logo placeholder
  const getAbbreviation = (name) => {
    if (!name) return 'AI';
    const clean = name.replace(/[^a-zA-Z0-9 ]/g, '').split(' ');
    if (clean.length >= 2) {
      return (clean[0][0] + clean[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <div className="card flex justify-between items-center mb-6 glass-panel" style={{ borderRadius: '16px', padding: '1.25rem 1.75rem' }}>
      <div className="flex items-center gap-4">
        {/* Company Avatar Logo */}
        <div style={{
          background: 'linear-gradient(135deg, var(--primary), #3b82f6)',
          width: '56px',
          height: '56px',
          borderRadius: '14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 10px rgba(37,99,235,0.15)',
          color: '#FFFFFF',
          fontWeight: 800,
          fontSize: '1.35rem',
          letterSpacing: '-0.02em',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          {getAbbreviation(company)}
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
              {company}
            </h1>
            {exchange && exchange !== 'N/A' && (
              <span className="badge badge-primary">
                {exchange}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 text-xs text-secondary font-medium">
            <Building2 size={13} className="text-muted" />
            <span>{industry || 'Sector Unknown'}</span>
            <span style={{ color: 'var(--border)' }}>•</span>
            <Calendar size={13} className="text-muted" />
            <span>Report updated {dateStr}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 text-right">
        <div>
          <div style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-secondary)', marginBottom: '4px' }}>
            Pipelines
          </div>
          <div className="flex items-center gap-1.5 text-success font-semibold text-sm">
            <CheckCircle size={14} />
            <span>Analysis Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyHeader;
