import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import ResearchHistory from './pages/ResearchHistory';

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard/:id" element={<Dashboard />} />
          <Route path="/history" element={<ResearchHistory />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;