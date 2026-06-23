import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Loader2, AlertCircle, Globe, LineChart, ShieldAlert, Cpu, CheckCircle2, ChevronRight, Activity, Files, Target } from 'lucide-react';
import { analyzeCompany } from '../services/api';

const Landing = () => {
  const [company, setCompany] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [loadingStep, setLoadingStep] = useState(0);
  const navigate = useNavigate();

  const loadingSteps = [
    "Searching Financial Sources...",
    "Analyzing Financial Metrics...",
    "Evaluating Risks...",
    "Generating AI Recommendation...",
    "Building Research Report..."
  ];

  // Auto-cycle through loading steps for visual intelligence feel
  useEffect(() => {
    let interval;
    if (loading) {
      setLoadingStep(0);
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev < loadingSteps.length - 1 ? prev + 1 : prev));
      }, 1800);
    } else {
      setLoadingStep(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!company.trim()) return;
    
    setLoading(true);
    setError('');
    
    try {
      const result = await analyzeCompany(company);
      if (result.success && result.data._id) {
        navigate(`/dashboard/${result.data._id}`);
      } else {
        setError('Failed to analyze company. Please try again.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred during analysis. Check backend server and API keys.');
      setLoading(false);
    }
  };

  const stats = [
    { label: "Companies Analyzed", value: "500+", icon: <Activity size={16} /> },
    { label: "Reports Generated", value: "1,200+", icon: <Files size={16} /> },
    { label: "Prediction Confidence", value: "92%", icon: <Target size={16} /> },
    { label: "Research Availability", value: "24/7", icon: <Globe size={16} /> }
  ];

  const featureCards = [
    {
      icon: <Globe size={24} className="text-primary" />,
      title: "Deep Search Web Integration",
      description: "Aggregates macro and micro data points across institutional sources, financial news outlets, and regulatory filings."
    },
    {
      icon: <LineChart size={24} className="text-primary" />,
      title: "Financial Strength Indexing",
      description: "Extracts underlying P/E ratios, ROE growth rates, debt percentages, and revenue history into a unified grid."
    },
    {
      icon: <ShieldAlert size={24} className="text-primary" />,
      title: "Automated Risk Modeling",
      description: "Scans sentiment and legal filings to dynamically compute a weighted risk score from 0 to 100."
    },
    {
      icon: <Cpu size={24} className="text-primary" />,
      title: "Groq Llama-3 Decision Engine",
      description: "Applies specialized investment criteria to generate final clear RECOMMENDATION decisions (INVEST or PASS)."
    }
  ];

  return (
    <div style={{ position: 'relative', minHeight: 'calc(100vh - 10rem)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '1rem 0' }}>
      <div className="animated-bg"></div>

      {loading ? (
        /* Dynamic Multi-Step AI Workflow Loader */
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card glass-panel text-center"
          style={{ padding: '3rem 2.5rem', maxWidth: '500px', width: '100%', boxShadow: 'var(--shadow-premium)', borderRadius: '24px' }}
        >
          <div className="flex justify-center mb-6">
            <Loader2 className="animate-spin text-primary" size={48} />
          </div>
          
          <h2 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>MarketLens AI Engine</h2>
          <p className="text-sm text-secondary mb-8">Analyzing equity research models for {company}</p>

          <div className="flex flex-col gap-4 text-left" style={{ margin: '0 auto', maxWidth: '340px' }}>
            {loadingSteps.map((step, idx) => {
              const isCompleted = idx < loadingStep;
              const isActive = idx === loadingStep;
              return (
                <div 
                  key={idx} 
                  className="flex items-center gap-3"
                  style={{ opacity: isCompleted || isActive ? 1 : 0.35, transition: 'all 0.3s' }}
                >
                  {isCompleted ? (
                    <CheckCircle2 size={18} className="text-success" />
                  ) : isActive ? (
                    <Loader2 className="animate-spin text-primary" size={18} />
                  ) : (
                    <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: '1px solid var(--border)' }} />
                  )}
                  <span style={{ 
                    fontSize: '0.875rem', 
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? 'var(--primary)' : isCompleted ? 'var(--text-primary)' : 'var(--text-secondary)'
                  }}>
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      ) : (
        <>
          {/* Hero Section */}
          <motion.div 
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', maxWidth: '800px', marginBottom: '2.5rem' }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(37,99,235,0.06)', border: '1px solid rgba(37,99,235,0.15)', borderRadius: '999px', padding: '6px 16px', marginBottom: '1.25rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                NEXT-GEN AI PIPELINE
              </span>
            </div>
            <h1 className="text-4xl font-extrabold mb-4 tracking-tight" style={{ 
              color: 'var(--text-primary)', 
              fontSize: '3rem', 
              lineHeight: 1.15,
              background: 'linear-gradient(135deg, #0F172A 0%, #2563EB 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              MarketLens AI
            </h1>
            <p className="text-lg text-secondary" style={{ maxWidth: '640px', margin: '0 auto', fontSize: '1.05rem', lineHeight: 1.6 }}>
              Institutional-grade AI investment research platform powered by Groq and real-time web intelligence.
            </p>
          </motion.div>

          {/* Search Box Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="card w-full max-w-2xl glass-panel"
            style={{ padding: '2rem', marginBottom: '2.5rem', boxShadow: 'var(--shadow-premium)', borderRadius: '20px' }}
          >
            <form onSubmit={handleSearch} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold" htmlFor="companySearch" style={{ color: 'var(--text-primary)' }}>
                  Search Company Name or Ticker Symbol
                </label>
                <div className="flex gap-3" style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center' }}>
                    <Search size={20} />
                  </div>
                  <input 
                    id="companySearch"
                    type="text" 
                    className="input" 
                    placeholder="e.g. Apple, TSLA, NVIDIA, Microsoft..." 
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    disabled={loading}
                    style={{ paddingLeft: '2.8rem', height: '54px', fontSize: '1rem', borderRadius: '12px' }}
                  />
                  <button 
                    type="submit" 
                    className="btn btn-primary" 
                    disabled={loading || !company.trim()} 
                    style={{ minWidth: '160px', height: '54px', borderRadius: '12px', fontSize: '0.95rem' }}
                  >
                    <span>Generate Report</span>
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
              
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 p-3.5 rounded-lg text-danger border" 
                  style={{ borderColor: 'var(--danger)', backgroundColor: 'var(--danger-bg)' }}
                >
                  <AlertCircle size={18} style={{ flexShrink: 0 }} />
                  <span className="text-sm font-medium" style={{ color: 'var(--danger-text)' }}>{error}</span>
                </motion.div>
              )}
            </form>
          </motion.div>

          {/* Stats Metrics Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="grid grid-cols-4 gap-6 max-w-3xl w-full mb-12"
          >
            {stats.map((stat, i) => (
              <div 
                key={i} 
                className="card flex flex-col justify-center items-center text-center"
                style={{ padding: '1rem', borderRadius: '14px', border: '1px solid var(--border)' }}
              >
                <div style={{ display: 'flex', gap: '6px', alignItems: 'center', fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>
                  {stat.icon}
                  <span>{stat.label}</span>
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '-0.02em' }}>
                  {stat.value}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Feature Highlights Section */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-4 gap-6 max-w-6xl w-full"
          >
            {featureCards.map((feat, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -6, boxShadow: 'var(--shadow-premium)' }}
                className="card card-hover flex flex-col gap-3.5"
                style={{ borderRadius: '18px', padding: '1.5rem 1.75rem' }}
              >
                <div style={{ 
                  backgroundColor: 'var(--primary-light)', 
                  width: '48px', 
                  height: '48px', 
                  borderRadius: '14px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                }}>
                  {feat.icon}
                </div>
                <h3 className="font-bold text-base" style={{ color: 'var(--text-primary)', marginTop: '0.25rem', letterSpacing: '-0.01em' }}>{feat.title}</h3>
                <p className="text-xs text-secondary" style={{ lineHeight: 1.6 }}>{feat.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </>
      )}
    </div>
  );
};

export default Landing;
