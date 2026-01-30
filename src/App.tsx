import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import LoadingScreen from './components/common/LoadingScreen';
import ScrollToTop from './components/common/ScrollToTop';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import VerificationPage from './pages/VerificationPage';
import ProjectsPage from './pages/ProjectsPage';
import ConsultancyPage from './pages/ConsultancyPage';
import AboutPage from './pages/AboutPage';
import './App.css';

// Component to reset scroll position on route change
const ScrollReset = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function AppContent() {
  return (
    <>
      <ScrollReset />
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/verification" element={<VerificationPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/consultancy" element={<ConsultancyPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Simulate initial load
    const timer = setTimeout(() => {
      setIsLoading(false);
      setShowContent(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      {isLoading && <LoadingScreen />}
      <div
        className="app"
        style={{
          opacity: showContent ? 1 : 0,
          transition: 'opacity 0.5s ease'
        }}
      >
        <AppContent />
      </div>
    </Router>
  );
}

export default App;
