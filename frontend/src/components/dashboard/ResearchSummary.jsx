const ResearchSummary = ({ summary, thesis }) => {
  return (
    <div className="grid grid-cols-2 gap-6 mb-8">
      <div className="card">
        <h2 className="text-xl font-bold mb-4 border-b pb-2" style={{ borderColor: 'var(--border-color)' }}>Company Overview</h2>
        <p className="text-muted" style={{ whiteSpace: 'pre-line' }}>{summary || 'No summary available.'}</p>
      </div>
      <div className="card" style={{ backgroundColor: '#f0fdf4', borderColor: '#bbf7d0' }}>
        <h2 className="text-xl font-bold mb-4 border-b pb-2 text-success" style={{ borderColor: '#bbf7d0' }}>Investment Thesis</h2>
        <p style={{ color: '#166534', whiteSpace: 'pre-line' }}>{thesis || 'No thesis available.'}</p>
      </div>
    </div>
  );
};

export default ResearchSummary;
