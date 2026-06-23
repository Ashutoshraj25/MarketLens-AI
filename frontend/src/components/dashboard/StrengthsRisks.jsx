import { TrendingUp, AlertOctagon } from 'lucide-react';

const StrengthsRisks = ({ strengths = [], risks = [] }) => {
  return (
    <div className="grid grid-cols-2 gap-6 mb-8">
      <div className="card">
        <div className="flex items-center gap-2 mb-4 border-b pb-2" style={{ borderColor: 'var(--border-color)' }}>
          <TrendingUp className="text-success" size={24} />
          <h2 className="text-xl font-bold">Key Strengths</h2>
        </div>
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem' }}>
          {strengths.map((strength, idx) => (
            <li key={idx} className="mb-2 text-muted">{strength}</li>
          ))}
          {strengths.length === 0 && <li className="text-muted">No strengths identified.</li>}
        </ul>
      </div>

      <div className="card">
        <div className="flex items-center gap-2 mb-4 border-b pb-2" style={{ borderColor: 'var(--border-color)' }}>
          <AlertOctagon className="text-danger" size={24} />
          <h2 className="text-xl font-bold">Key Risks</h2>
        </div>
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem' }}>
          {risks.map((risk, idx) => (
            <li key={idx} className="mb-2 text-muted">{risk}</li>
          ))}
          {risks.length === 0 && <li className="text-muted">No risks identified.</li>}
        </ul>
      </div>
    </div>
  );
};

export default StrengthsRisks;
