import { ExternalLink, Calendar, Newspaper } from 'lucide-react';
import { motion } from 'framer-motion';

const NewsTab = ({ news }) => {
  if (!news || news.length === 0) {
    return <div className="card text-center p-8 text-muted">No recent news publications found.</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {news.map((item, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: idx * 0.05 }}
          className="card card-hover"
          style={{ 
            borderRadius: '14px', 
            padding: '1.25rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}
        >
          <div className="flex justify-between items-start gap-4">
            <a 
              href={item.url} 
              target="_blank" 
              rel="noreferrer" 
              className="font-bold text-base hover:text-primary transition-colors flex items-center gap-2"
              style={{ color: 'var(--text-primary)', lineHeight: 1.4 }}
            >
              <span>{item.title}</span>
              <ExternalLink size={14} style={{ flexShrink: 0 }} />
            </a>
          </div>

          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            {item.description || 'Recent market reporting regarding company activities, equity updates, and quarterly progress filings.'}
          </p>

          <div className="flex items-center gap-4 text-xs font-semibold" style={{ marginTop: '0.25rem' }}>
            <span className="badge badge-gray" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Newspaper size={11} />
              {item.source || 'News Source'}
            </span>

            {item.date && (
              <span className="flex items-center gap-1 text-light">
                <Calendar size={11} /> 
                {new Date(item.date).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </span>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default NewsTab;
