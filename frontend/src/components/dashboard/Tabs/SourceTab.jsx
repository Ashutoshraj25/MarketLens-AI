import { ExternalLink, ShieldCheck, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const SourceTab = ({ sources }) => {
  if (!sources || sources.length === 0) {
    return <div className="card text-center p-8 text-muted">No external research sources linked.</div>;
  }

  // Parse the host/domain name to display as Source Title
  const getDomainName = (urlStr) => {
    try {
      const url = new URL(urlStr);
      let hostname = url.hostname;
      if (hostname.startsWith('www.')) {
        hostname = hostname.substring(4);
      }
      return hostname.charAt(0).toUpperCase() + hostname.slice(1);
    } catch (e) {
      return 'Financial Intelligence Source';
    }
  };

  // Dynamically estimate credibility badge details based on domain name
  const getCredibilityStatus = (domain) => {
    const d = domain.toLowerCase();
    if (d.includes('sec.gov') || d.includes('gov') || d.includes('reuters') || d.includes('bloomberg') || d.includes('wsj') || d.includes('morningstar')) {
      return { label: 'High / Institutional', badgeStyle: 'badge-success' };
    }
    if (d.includes('yahoo') || d.includes('seekingalpha') || d.includes('fool') || d.includes('marketwatch')) {
      return { label: 'Reliable / Secondary', badgeStyle: 'badge-primary' };
    }
    return { label: 'Standard Web Source', badgeStyle: 'badge-gray' };
  };

  return (
    <div className="grid grid-cols-2 gap-6">
      {sources.map((source, idx) => {
        const domain = getDomainName(source);
        const cred = getCredibilityStatus(domain);
        
        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25, delay: idx * 0.05 }}
            className="card card-hover flex justify-between items-center"
            style={{ borderRadius: '14px', padding: '1.25rem' }}
          >
            <div className="flex items-center gap-3.5" style={{ minWidth: 0 }}>
              <div style={{
                backgroundColor: 'var(--primary-light)',
                color: 'var(--primary)',
                padding: '8px',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Globe size={18} />
              </div>
              
              <div style={{ minWidth: 0 }}>
                <h4 style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {domain}
                </h4>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={12} className="text-muted" />
                  <span className={`badge ${cred.badgeStyle}`} style={{ fontSize: '0.625rem', padding: '1px 6px' }}>
                    {cred.label}
                  </span>
                </div>
              </div>
            </div>

            <a 
              href={source} 
              target="_blank" 
              rel="noreferrer" 
              className="btn btn-outline"
              style={{ padding: '8px', borderRadius: '8px', flexShrink: 0 }}
            >
              <ExternalLink size={14} />
            </a>
          </motion.div>
        );
      })}
    </div>
  );
};

export default SourceTab;
