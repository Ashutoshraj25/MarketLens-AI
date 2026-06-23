import { ExternalLink } from 'lucide-react';

const RecentNews = ({ news = [], sources = [] }) => {
  return (
    <div className="grid grid-cols-2 gap-6 mb-8">
      <div className="card">
        <h2 className="text-xl font-bold mb-4 border-b pb-2" style={{ borderColor: 'var(--border-color)' }}>Recent News & Sentiment</h2>
        <div className="flex flex-col gap-4">
          {news.slice(0, 5).map((item, idx) => (
            <div key={idx} style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
              <a href={item.url} target="_blank" rel="noreferrer" className="font-semibold text-primary hover:underline flex items-center gap-1">
                {item.title} <ExternalLink size={14} />
              </a>
              <div className="text-xs text-muted mt-1 flex justify-between">
                <span>{item.source || 'News Source'}</span>
                <span>{item.date ? new Date(item.date).toLocaleDateString() : ''}</span>
              </div>
            </div>
          ))}
          {news.length === 0 && <p className="text-muted">No recent news found.</p>}
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-bold mb-4 border-b pb-2" style={{ borderColor: 'var(--border-color)' }}>Research Sources</h2>
        <ul className="flex flex-col gap-2">
          {sources.map((source, idx) => (
            <li key={idx} className="text-sm">
              <a href={source} target="_blank" rel="noreferrer" className="text-muted hover:text-primary hover:underline truncate block" style={{ maxWidth: '100%' }}>
                {source}
              </a>
            </li>
          ))}
          {sources.length === 0 && <p className="text-muted">No sources available.</p>}
        </ul>
      </div>
    </div>
  );
};

export default RecentNews;
