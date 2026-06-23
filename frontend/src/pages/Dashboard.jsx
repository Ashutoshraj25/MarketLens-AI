import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, ArrowLeft } from 'lucide-react';
import { getResearchById } from '../services/api';
import CompanyHeader from '../components/dashboard/CompanyHeader';
import DecisionSection from '../components/dashboard/DecisionSection';
import SummaryTab from '../components/dashboard/Tabs/SummaryTab';
import FinancialTab from '../components/dashboard/Tabs/FinancialTab';
import RiskTab from '../components/dashboard/Tabs/RiskTab';
import NewsTab from '../components/dashboard/Tabs/NewsTab';
import SourceTab from '../components/dashboard/Tabs/SourceTab';
import Charts from '../components/dashboard/Charts';

const Dashboard = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('summary');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getResearchById(id);
        if (result.success) {
          setData(result.data);
        } else {
          setError('Research not found.');
        }
      } catch (err) {
        setError('Failed to fetch research data.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full" style={{ minHeight: '80vh' }}>
        <div className="flex flex-col items-center gap-4 text-primary">
          <Loader2 className="animate-spin text-primary" size={40} />
          <span className="font-semibold text-base text-secondary">Generating Intelligence Dossier...</span>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-8 h-full flex items-center justify-center" style={{ minHeight: '80vh' }}>
        <div className="card text-center w-full max-w-md" style={{ borderRadius: '16px' }}>
          <h2 className="text-xl font-bold text-danger mb-4">{error}</h2>
          <button className="btn btn-primary w-full" onClick={() => navigate('/')}>Return Home</button>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'summary', label: 'Summary' },
    { id: 'financials', label: 'Financials' },
    { id: 'risks', label: 'Risks & Strengths' },
    { id: 'news', label: 'News Feed' },
    { id: 'charts', label: 'Charts' },
    { id: 'sources', label: 'Sources' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-[1400px] mx-auto w-full"
    >
      <div className="flex justify-between items-center mb-6">
        <button 
          className="btn btn-outline text-xs font-semibold px-4 py-2" 
          onClick={() => navigate(-1)}
          style={{ borderRadius: '10px' }}
        >
          <ArrowLeft size={14} /> <span>Back</span>
        </button>
      </div>

      {/* Header and KPI cards */}
      <CompanyHeader company={data.company} industry={data.industry} exchange={data.exchange} />
      
      <DecisionSection 
        decision={data.decision} 
        confidence={data.confidence} 
        riskScore={data.riskScore} 
      />

      {/* Pill Tabs Navigation */}
      <div className="tabs-navigation">
        {tabs.map((tab) => (
          <button 
            key={tab.id}
            className={`tab-pill ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Contents with animations */}
      <div className="tab-content pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {activeTab === 'summary' && <SummaryTab data={data} />}
            {activeTab === 'financials' && <FinancialTab financials={data.financials} />}
            {activeTab === 'risks' && <RiskTab risks={data.risks} strengths={data.strengths} />}
            {activeTab === 'news' && <NewsTab news={data.news} />}
            {activeTab === 'sources' && <SourceTab sources={data.sources} />}
            {activeTab === 'charts' && <Charts confidence={data.confidence} riskScore={data.riskScore} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Dashboard;